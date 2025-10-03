app.controller('AdminRequestsCtrl', function ($scope, $timeout, ProductService) {
  $scope.pendingOrders = [];
  $scope.confirmedOrders = [];
  $scope.cancelledOrders = [];
  $scope.message = null;

  // Load orders and normalize items
  function loadRequests() {
    ProductService.getAllOrders().then(data => {
      $scope.pendingOrders = data.pending;
      $scope.confirmedOrders = data.confirmed;
      $scope.cancelledOrders = data.cancelled;
    });
  }
  loadRequests();
  $scope.reloadData = function () {
    loadRequests();
  };

  // auto-refresh every 5 seconds
  setInterval(function () {
    $scope.$applyAsync(function () {
      loadRequests();
    });
  }, 3000);

  // Admin marks order as complete
  $scope.completeOrder = function (order) {
    Swal.fire({
      title: 'Are you sure?',
      text: "Do you want to confirm this order?",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, confirm it!',
      cancelButtonText: 'Cancel'
    }).then((result) => {
      if (result.isConfirmed) {
        ProductService.markOrderComplete(order.id).then(function () {
          let idx = $scope.pendingOrders.findIndex(r => r.id === order.id);
          if (idx !== -1) {
            let confirmedOrder = $scope.pendingOrders.splice(idx, 1)[0];
            confirmedOrder.status = 'Confirmed';
            $scope.confirmedOrders.push(confirmedOrder);
          }
          $scope.message = "Order marked as confirmed!";
          $timeout(() => $scope.message = "", 2000);
        });
      }
    });
  };

  // Admin marks order as cancelled
  // Admin marks order as cancelled
  $scope.cancelOrder = function (order) {
    Swal.fire({
      title: 'Are you sure?',
      text: "Do you want to cancel this order?",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, cancel it!',
      cancelButtonText: 'No, keep it'
    }).then((result) => {
      if (result.isConfirmed) {
        ProductService.markOrderCancelled(order.id).then(function () {
          // Remove from pendingOrders
          let idx = $scope.pendingOrders.findIndex(r => r.id === order.id);
          if (idx !== -1) {
            let cancelledOrder = $scope.pendingOrders.splice(idx, 1)[0];

            // Update status and recalculate totals
            cancelledOrder.status = 'Cancelled';
            cancelledOrder.items = cancelledOrder.items.map(i => ({
              ...i,
              quantity: i.quantity || 1,
              totalPrice: i.totalPrice || i.price * (i.quantity || 1)
            }));
            cancelledOrder.totalPrice = cancelledOrder.items.reduce((sum, i) => sum + i.totalPrice, 0);

            // Push to cancelledOrders
            $scope.cancelledOrders.push(cancelledOrder);
          }
          // Show message
          $scope.message = "Order has been cancelled.";
          $timeout(function () { $scope.message = ""; }, 2000);
          // Reload any other data if needed
          $scope.reloadData();
        });
      }
    });
  };
});