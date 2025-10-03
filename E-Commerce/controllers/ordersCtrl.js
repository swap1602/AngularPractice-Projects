app.controller('OrdersCtrl', function($scope, AuthService, ProductService) {
  $scope.orders = [];
  $scope.message = null;

  const user = AuthService.getCurrentUser();
  if (!user) {
    $scope.message = "Please login to view your orders!";
    return;
  }

  function loadOrders() {
    ProductService.getOrderRequests().then(function(data) {
      // Show only orders of this user
      $scope.orders = data.filter(o => o.username === user.username);
    });
  }

  loadOrders();
});
