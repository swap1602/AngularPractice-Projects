app.controller('AuthCtrl', function($scope, $location, $timeout, AuthService) {
  $scope.signupForm = {};
  $scope.loginForm = {};
  $scope.error = null;
  $scope.success = null;

  // Signup function
  $scope.signup = function() {
    $scope.error = null;
    AuthService.signup($scope.signupForm)
      .then(function(user) {
        $scope.success = "Signup successful!! Please login.";
        $timeout(function() {
        $location.path('/login');
        },800);
      })
      .catch(function(err) {
        $scope.error = err;
      });
  };

  // Login function
  $scope.login = function() {
    $scope.error = null;
    AuthService.login($scope.loginForm.username, $scope.loginForm.password)
      .then(function(user) {
        $scope.success = "Login successful! Redirecting...";
        $location.path('/products');
      })
      .catch(function(err) {
        $scope.error = err;
      });
  };
});
