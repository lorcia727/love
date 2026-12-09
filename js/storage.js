/* ==========================================================================
   Optimized Browser Storage: IndexedDB for Photos + Debounced localStorage
   ========================================================================== */
window.GreenStorage = (function () {
  const LS_KEY = 'green_trianon_v4_state';
  const DB_NAME = 'GreenTrianonPhotosDB';
  const STORE_NAME = 'photos';
  let dbPromise = null;
  let saveTimer = null;

  function openDB() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve) => {
      if (!window.indexedDB) { resolve(null); return; }
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    });
    return dbPromise;
  }

  return {
    loadState(defaults) {
      try {
        const raw = localStorage.getItem(LS_KEY);
        if (!raw) return structuredClone(defaults);
        const parsed = JSON.parse(raw);
        return Object.assign(structuredClone(defaults), parsed);
      } catch {
        return structuredClone(defaults);
      }
    },
    saveStateDebounced(state) {
      clearTimeout(saveTimer);
      saveTimer = setTimeout(() => {
        try {
          // Never put large user photo blobs in localStorage
          const { customPhotos, ...lightState } = state;
          localStorage.setItem(LS_KEY, JSON.stringify(lightState));
        } catch (e) {
          console.warn('localStorage save skipped:', e);
        }
      }, 280);
    },
    async loadPhotos() {
      const db = await openDB();
      if (!db) return [];
      return new Promise((resolve) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const req = tx.objectStore(STORE_NAME).getAll();
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => resolve([]);
      });
    },
    async savePhoto(photoObj) {
      const db = await openDB();
      if (!db) return;
      return new Promise((resolve) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).put(photoObj);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
    },
    async deletePhoto(id) {
      const db = await openDB();
      if (!db) return;
      return new Promise((resolve) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).delete(id);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
    },
    // Downscale & compress uploaded image asynchronously so IndexedDB stays tiny
    compressImageFile(file, maxSide = 900) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = reject;
        reader.onload = () => {
          const img = new Image();
          img.onload = () => {
            const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
            const w = Math.round(img.width * scale);
            const h = Math.round(img.height * scale);
            const c = document.createElement('canvas');
            c.width = w; c.height = h;
            c.getContext('2d').drawImage(img, 0, 0, w, h);
            resolve(c.toDataURL('image/webp', 0.82));
          };
          img.onerror = reject;
          img.src = reader.result;
        };
        reader.readAsDataURL(file);
      });
    }
  };
})();
