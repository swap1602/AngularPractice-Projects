app.controller("LoginController", function ($scope, $rootScope, $location, StorageService, toaster) {
  $scope.login = {};

  $scope.signin = function () {
    const users = StorageService.getUsers();
    const email = $scope.login.email.toLowerCase().trim();
    const inputPasswordHash = CryptoJS.SHA256($scope.login.password).toString();

    const authenticated = users.find(u => u.email === email && u.password === inputPasswordHash);

    if (authenticated) {
      StorageService.setLoggedInUser(authenticated);
      $rootScope.loggedInUser = authenticated;

      StorageService.ensureContacts(authenticated.userId);

      $scope.login = {};
      $location.path("/");  // redirect to home
    } else {
      toaster.pop('error', "Login Failed", "Invalid credentials!");
    }
  };
});
