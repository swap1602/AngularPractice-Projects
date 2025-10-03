// Contact Controller
app.controller("ContactController", function ($scope) {
    $scope.message = "Contact Us through this page.";
    $scope.contact = {};

    $scope.sendMessage = function () {
        alert("Thank you " + $scope.contact.name + "! Your message has been sent.");
        $scope.contact = {};
    };
});