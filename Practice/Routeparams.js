
var app = angular.module("myApp" , ["ngRoute"]);
app.config(function($routeProvider){
$routeProvider
// route with single parameter
.when("/user/:userId",
		{
        templateUrl: "Routeparams.html",
        controller: "myCntrl"
        })

// route with multiple parameters
.when("/user/:userId/product/:productId",
{
        templateUrl: "Productparams.html",
        controller: "productCntrl"
})

.otherwise({
		redirectTo: "/"
        });
});

// Controller to read the route parameters
    app.controller("myCntrl", function($scope, $routeParams){
    $scope.userId = $routeParams.userId;
    });

    app.controller("productCntrl", function($scope, $routeParams){
    $scope.userId = $routeParams.userId;
    $scope.productId = $routeParams.productId;
    });
