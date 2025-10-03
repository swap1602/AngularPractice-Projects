app.controller('AdminCtrl', function ($scope, $timeout, ProductService) {
  $scope.products = [];
  $scope.form = {};
  $scope.editing = false;
  $scope.showModal = false;
  $scope.message = null;

  // Load products from localStorage
  function load() {
    ProductService.list().then(function (data) {
      $scope.products = data;
    });
  }
  load();

  // Open modal for adding product
  $scope.openAddModal = function () {
    $scope.form = {};
    $scope.editing = false;
    $scope.showModal = true;
  };

  // Open modal for editing product
  $scope.openEditModal = function (product) {
    $scope.form = angular.copy(product);
    $scope.editing = true;
    $scope.showModal = true;
  };

  // Close modal
  $scope.closeModal = function () {
    $scope.showModal = false;
    $scope.form = {};
    $scope.editing = false;
    const fileInput = document.getElementById("userImage");
    if (fileInput) fileInput.value = "";
    if ($scope.addUserForm) {
      $scope.addUserForm.$setPristine();
      $scope.addUserForm.$setUntouched();
    }
  };

  // Add product
  $scope.add = function () {
    ProductService.add(angular.copy($scope.form)).then(function () {
      $scope.message = "Product added!";
      $scope.closeModal();
      load();
    });
    $timeout(function () { $scope.message = ""; }, 1000);
  };

  // Update product
  $scope.update = function () {
    ProductService.update($scope.form).then(function () {
      $scope.message = "Product updated!";
      $scope.closeModal();
      load();
    });
    $timeout(function () { $scope.message = ""; }, 1000);
  };

  // Delete product
  $scope.delete = function (id) {
    if (confirm("Delete this product?")) {
      ProductService.remove(id).then(function () {
        $scope.message = "Product deleted!";
        load();
      });
    }
    $timeout(function () { $scope.message = ""; }, 1000);
  };
});
