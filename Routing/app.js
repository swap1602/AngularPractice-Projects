var app = angular.module("myApp", ["ngRoute", "ngAnimate", "toaster"]);
app.config(function($routeProvider) {
  $routeProvider
    .when('/', { templateUrl: 'views/Home.html', controller: 'HomeController' })
    .when('/about', { templateUrl: 'views/About.html', controller: 'AboutController' })
    .when('/contact', { templateUrl: 'views/Contact.html', controller: 'ContactController' })
    .when('/signup', { templateUrl: 'views/Signup.html', controller: 'SignupController' })
    .when('/login', { templateUrl: 'views/Login.html', controller: 'LoginController' })
    .when('/user-details', { templateUrl: 'views/UserDetails.html', controller: 'UserDetailsController' })
    .otherwise({ redirectTo: '/login' });
});

app.run(function($rootScope, $location, StorageService) {
  $rootScope.loggedInUser = StorageService.getLoggedInUser();
  $rootScope.currentPage = null;

  $rootScope.$on('$routeChangeStart', function(event, next) {
    $rootScope.currentPage = next.originalPath === '/login' ? 'login' :
                             next.originalPath === '/signup' ? 'signup' : null;

    const loggedInUser = StorageService.getLoggedInUser();

    // If not logged in and accessing protected route
    if (!loggedInUser && next.originalPath !== '/login' && next.originalPath !== '/signup') {
      event.preventDefault();
      $location.path('/login');
    }

    // If logged in and accessing login/signup
    if (loggedInUser && (next.originalPath === '/login' || next.originalPath === '/signup')) {
      event.preventDefault();
      $location.path('/');
    }
  });
});

