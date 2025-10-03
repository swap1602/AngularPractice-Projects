app.directive("custCardControl", function () {
    return {
        restrict: "E",
        scope: {
            info: "="
        },
        template: `
          <div style="border:1px solid #ddd; padding:15px; margin:10px; border-radius:8px; width:250px;">
            <p>Name: {{info.name}}</p>
            <p>Email: {{info.email}}</p>
            <p>Age: {{info.age}}</p>
            <button ng-click="increaseAge()">Increase Age</button>
          </div>
        `,
        controller: function ($scope) {
            // directive-specific logic
            $scope.increaseAge = function () {
                $scope.info.age++;
            };
        }
    };
});

app.controller("CardControlController", function($scope) {
    $scope.customersList = [
    {
        name: 'Swapnil',
        email: 'swap@123gmail.com',
        age: 28
    },
    {
        name: 'Sagar',
        email: 'sag@123gmail.com',
        age: 30
    }];
});