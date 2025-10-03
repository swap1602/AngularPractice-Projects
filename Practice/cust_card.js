var app = angular.module("myApp",[]);
app.directive("custCard", function () {
    return {
        restrict: "E", // use as <user-card>
        scope: {
            info: "="   // two-way binding
        },
        template: `
          <div style="border:1px solid #ddd; padding:15px; margin:10px; border-radius:8px; width:250px;">
            <p>Name: {{info.name}}</p>
            <p>Email: {{info.email}}</p>
            <p>Age: {{info.age}}</p>
          </div>
        `
    };
});

app.controller("CardController", function($scope) {
    $scope.customers = [
    {
        name: 'Swapnil',
        email: 'swap@gmail.com',
        age: 28
    },
    {
        name: 'Sagar',
        email: 'sagar@gmail.com',
        age: 30
    }];
});