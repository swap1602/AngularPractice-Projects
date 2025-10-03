var app = angular.module("myApp", []);

// --------- Factory ----------
app.factory("CounterFactory", function() {
  var count = 0;
  return {
    increment: function() { count++; return count; },
    decrement: function() { count--; return count; },
    getCount: function() { return count; }
  };
});

// --------- Service ----------
app.service("CounterService", function() {
  this.count = 0;
  this.increment = function() { return ++this.count; };
  this.decrement = function() { return --this.count; };
});

// --------- Provider ----------
app.provider("ApiProvider", function() {
  var apiUrl = "https://default-api.com";

  this.setApiUrl = function(url) { apiUrl = url; };

  this.$get = function() {
    return {
      getUrl: function() { return apiUrl; },
      setUrl: function(url) { apiUrl = url; }
    };
  };
});

// Configure provider
app.config(function(ApiProviderProvider) {
  ApiProviderProvider.setApiUrl("https://api.example.com/v1");
});

// --------- Controller ----------
app.controller("MainCtrl", function($scope, CounterFactory, CounterService, ApiProvider) {
  // Factory
  $scope.factoryCount = CounterFactory.getCount();
  $scope.incrementFactory = function() {
    $scope.factoryCount = CounterFactory.increment();
  };
  $scope.decrementFactory = function() {
    $scope.factoryCount = CounterFactory.decrement();
  };

  // Service
  $scope.serviceCount = CounterService.count;
  $scope.incrementService = function() {
    $scope.serviceCount = CounterService.increment();
  };
  $scope.decrementService = function() {
    $scope.serviceCount = CounterService.decrement();
  };

  // Provider
  $scope.apiUrl = ApiProvider.getUrl();
  $scope.changeApiUrl = function() {
    ApiProvider.setUrl("https://new-api.com");
    $scope.apiUrl = ApiProvider.getUrl();
  };
});
