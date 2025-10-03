app.factory('AuthService', function ($window, $q) {
  const KEY_USERS = 'ecom_users';
  const KEY_CURRENT = 'ecom_currentUser';

  function loadUsers() {
    const json = $window.localStorage.getItem(KEY_USERS);
    return json ? JSON.parse(json) : [];
  }

  function saveUsers(users) {
    $window.localStorage.setItem(KEY_USERS, JSON.stringify(users));
  }

  return {
    signup: function (user) {
      return $q(function (resolve, reject) {
        const users = loadUsers();

        // Check if username already exists
        if (users.find(u => u.username === user.username)) {
          return reject('Username already exists!');
        }
        console.log(typeof user.username, user.username);

        // Simple email regex validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(user.username)) {
          return reject('Invalid email address!');
        }
        users.push(user);
        saveUsers(users);
        resolve(user);
      });
    },

    login: function (username, password) {
      return $q(function (resolve, reject) {
        const users = loadUsers();
        const user = users.find(u => u.username === username && u.password === password);
        if (user) {
          $window.localStorage.setItem(KEY_CURRENT, JSON.stringify(user));
          resolve(user);
        } else {
          reject('Invalid username or password!');
        }
      });
    },

    logout: function () {
      $window.localStorage.removeItem(KEY_CURRENT);
    },

    isAuthenticated: function () {
      return !!$window.localStorage.getItem(KEY_CURRENT);
    },

    getCurrentUser: function () {
      return JSON.parse($window.localStorage.getItem(KEY_CURRENT) || null);
    }
  };
});
