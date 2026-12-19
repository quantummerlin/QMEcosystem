(() => {
    const fallback = new Map();
    const storage = {
        isPersistent(key) { return !fallback.has(key); },
        getItem(key) {
            if (fallback.has(key)) return fallback.get(key);
            try { return localStorage.getItem(key); } catch { return null; }
        },
        setItem(key, value) {
            try {
                localStorage.setItem(key, value);
                fallback.delete(key);
                return true;
            } catch {
                fallback.set(key, value);
                return false;
            }
        },
        removeItem(key) {
            try {
                localStorage.removeItem(key);
                fallback.delete(key);
            } catch {
                fallback.set(key, null);
            }
        }
    };

    function readJSON(key, source = storage) {
        try { return JSON.parse(source.getItem(key)); } catch { return null; }
    }

    const handoffKey = 'christmas-sb-today-profile';
    function passToToday(userData, readingId) {
        try {
            sessionStorage.setItem(handoffKey, JSON.stringify({ userData, readingId }));
            return true;
        } catch {
            return false;
        }
    }

    function todayHandoff() {
        try { return readJSON(handoffKey, sessionStorage); } catch { return null; }
    }

    window.QMReadingStorage = { storage, readJSON, passToToday, todayHandoff };
})();
