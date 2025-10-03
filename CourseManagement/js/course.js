var app = angular.module("elearnApp", ["ngRoute"]);

app.config(function ($routeProvider) {
    $routeProvider
        .when("/login", { templateUrl: "views/login.html", controller: "LoginCtrl" })
        .when("/signup", { templateUrl: "views/signup.html", controller: "SignupCtrl" })
        .when("/courses", { templateUrl: "views/courses.html", controller: "CourseCtrl" })
        .when("/courses/manage", { templateUrl: "views/manageCourses.html", controller: "ManageCourseCtrl" })
        .when("/live-class", { templateUrl: "views/live.html", controller: "LiveCtrl" })
        .when("/announcements", { templateUrl: "views/announcements.html", controller: "AnnouncementCtrl" })
        .otherwise({ redirectTo: "/signup" });
});

// Global controller
app.controller("MainCtrl", function ($scope, $rootScope, $location) {
    $rootScope.currentUser = JSON.parse(localStorage.getItem("currentUser")) || null;

    $scope.isInstructor = function () {
        return $rootScope.currentUser && $rootScope.currentUser.role === "Instructor";
    };
    $scope.goLogin = function () { $location.path("/login"); };
    $scope.logout = function () {
        $rootScope.currentUser = null;
        localStorage.removeItem("currentUser");
        $location.path("/login");
    };
});

// LocalStorage utility
app.factory("StorageService", function () {
    return {
        save: function (key, data) { localStorage.setItem(key, JSON.stringify(data)); },
        load: function (key, def) { return JSON.parse(localStorage.getItem(key)) || def; },
        clear: function (key) { localStorage.removeItem(key); }
    };
});

