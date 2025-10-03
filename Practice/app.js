var app = angular.module("myApp", ["ngRoute"]);

app.controller("MainController", function($scope) {
    $scope.name = "World";
});

app.controller("HomeController", function($scope) {
    $scope.message = "Welcome to the Home Page!";
});

app.controller("AboutController", function($scope) {
    $scope.message = "Learn more About Us on this page.";
});

app.controller("ContactController", function($scope) {
    $scope.message = "Contact Us through this page.";
});

app.config(function($routeProvider){
    $routeProvider
    .when('/',
        {
            templateUrl: '<h2>Home Page</h2>',
            controller: 'HomeController'
        })
    .when('/about',
        {
            templateUrl: '<h2>About Page</h2>',
            controller: 'AboutController'
        })
    .when('/contact',
        {
            templateUrl: '<h2>Contact Page</h2>',
            controller: 'ContactController'
        })
        .otherwise({redirectTo: '/'});

});
