app.controller("HomeController", function ($scope, toaster) {
    $scope.message = "Welcome to the Home Page!";

    $scope.testToast = function () {
        toaster.pop('success', "Working!", "This is a test toast.");
    };
});