var app = angular.module("myApp", ["ngRoute"]);

app.config(function($routeProvider){
    $routeProvider
    .when("/search", {
        templateUrl: "Querryparams.html",
        controller: "SearchCntrl"   
    })
    .otherwise({
        redirectTo: "/search?keyword=default&brand=none"
    });
});

app.controller("SearchCntrl", function($scope, $location){
    var query = $location.search(); //AngularJS $location.search() parses the query string into an object:
    $scope.keyword = query.keyword;
    $scope.brand = query.brand;
});