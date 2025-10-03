app.factory("StorageService", function($window) {
  const STORAGE = $window.localStorage;

  function getItem(key) {
    try { return JSON.parse(STORAGE.getItem(key)) || null; }
    catch(e) { console.error("Invalid JSON for key:", key); return null; }
  }
  function setItem(key, value) { STORAGE.setItem(key, JSON.stringify(value)); }

  return {
    getUsers: () => getItem("users") || [],
    saveUsers: (users) => setItem("users", users),

    getLoggedInUser: () => getItem("loggedInUser"),
    setLoggedInUser: (user) => setItem("loggedInUser", user),
    clearLoggedInUser: () => STORAGE.removeItem("loggedInUser"),

    isLoggedIn: () => !!getItem("loggedInUser"),  // centralized check

    getContacts: (userId) => (getItem("contacts") || {})[userId] || [],
    saveContacts: (userId, contacts) => {
      const allContacts = getItem("contacts") || {};
      allContacts[userId] = contacts;
      setItem("contacts", allContacts);
    },
    ensureContacts: (userId) => {
      const allContacts = getItem("contacts") || {};
      if (!allContacts[userId]) {
        allContacts[userId] = [];
        setItem("contacts", allContacts);
      }
    }
  };
});
