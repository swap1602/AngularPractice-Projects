app.controller('ProductsCtrl', function ($scope, $timeout, ProductService, CartService, AuthService) {
  $scope.products = [];
  $scope.cart = [];
  $scope.total = 0;
  $scope.message = null;

  const user = AuthService.getCurrentUser();
  $scope.isAdminUser = user && user.isAdmin;

  // Load products
  ProductService.list().then(function (data) {
    $scope.products = data.map(p => ({ ...p, qty: 1 }));
  });

  // Load current cart for this user
  function loadCart() {
    if (!user) return;
    CartService.getCart(user.username).then(function (items) {
      $scope.cart = items;
      $scope.total = items.reduce((sum, p) => sum + p.totalPrice, 0);
    });
  }
  loadCart();

  // Add to cart
  $scope.addToCart = function (product) {
    if ($scope.isAdminUser) return;
    if (!user) {
      $scope.message = "Please login to add products to cart!";
      return;
    }

    CartService.addItem(user.username, product, product.qty).then(function () {
      $scope.message = `"${product.title}" added to cart!`;
      loadCart();
    });
    $timeout(function () { $scope.message = ""; }, 1000);
  };
});
