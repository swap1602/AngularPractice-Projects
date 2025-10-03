app.controller('NavCtrl', function($scope, $location, $timeout, AuthService) {
  $scope.nav = {
    getCurrentUser: AuthService.getCurrentUser,
    isAuthenticated: AuthService.isAuthenticated,
    isAdmin: function() {
      const user = AuthService.getCurrentUser();
      return user && user.isAdmin;
    },
    logout: function() {
      AuthService.logout();
      $timeout(function() {
        $location.path('/login'); 
      });
    }
  };
});
