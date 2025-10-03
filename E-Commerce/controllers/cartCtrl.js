app.controller('CartCtrl', function ($scope, $timeout, CartService, AuthService, ProductService) {
  $scope.cart = [];
  $scope.total = 0;
  $scope.message = null;

  const user = AuthService.getCurrentUser();
  if (!user) {
    $scope.message = "Please login to view your cart!";
    return;
  }

  function loadCart() {
    CartService.getCart(user.username).then(function (items) {
      $scope.cart = items;
      $scope.total = items.reduce((sum, p) => sum + p.totalPrice, 0);
    });
  }
  loadCart();
  $scope.removeItem = function (index) {
    $scope.cart.splice(index, 1);
    CartService.clearCart(user.username).then(() => {
      $scope.cart.forEach(item =>
        CartService.addItem(user.username, item, item.quantity)
      );
      loadCart();
    });
  };

  $scope.checkout = function () {
    if ($scope.cart.length === 0) {
      $scope.message = "Your cart is empty!";
      return;
    }
    // Prepare order items
    const orderItems = $scope.cart.map(i => ({
      id: i.id,
      title: i.title,
      price: i.price,
      quantity: i.quantity,
      totalPrice: i.totalPrice
    }));

    const grandTotal = orderItems.reduce((sum, i) => sum + i.totalPrice, 0);

    // Call ProductService to add to ecom_requests only
    ProductService.addOrderRequest(user.username, orderItems).then(() => {
      $scope.message = `Order placed successfully! Total: ₹${grandTotal}`;
      console.log("Order placed:", { user: user.username, items: orderItems, grandTotal });
      CartService.clearCart(user.username).then(loadCart);
      $timeout(function () { $scope.message = ""; }, 1000);
    });
  };
});