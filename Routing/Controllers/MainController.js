app.controller("MainController", function ($scope, $rootScope, $location) {
  console.log("MainController loaded!");
  $scope.$root = $rootScope;

  // Logout
  $scope.logout = function () {
    localStorage.removeItem("loggedInUser");
    $rootScope.loggedInUser = null;
    $location.path("/login");
  };
});
