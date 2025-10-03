var app = angular.module('ecomApp', ['ngRoute']);

app.config(function ($routeProvider) {
    $routeProvider
        .when('/login', { templateUrl: 'views/login.html', controller: 'AuthCtrl' })
        .when('/signup', { templateUrl: 'views/signup.html', controller: 'AuthCtrl' })
        .when('/products', { templateUrl: 'views/products.html', controller: 'ProductsCtrl' })
        .when('/cart', { templateUrl: 'views/cart.html', controller: 'CartCtrl' })
        .when('/orders', { templateUrl: 'views/orders.html', controller: 'OrdersCtrl' })
        .when('/admin', { templateUrl: 'views/admin.html', controller: 'AdminCtrl' })
        .when('/admin-requests', { templateUrl: 'views/admin-requests.html', controller: 'AdminRequestsCtrl' })
        .otherwise({ redirectTo: '/login' });
});

app.run(function ($rootScope, $location, AuthService) {
    $rootScope.$on('$routeChangeStart', function (event, next) {
        const authRequired = ['/cart', '/orders','/products'];
        const adminPages = ['/admin', '/admin-requests']; 
        const publicPages = ['/login', '/signup'];

        const user = AuthService.getCurrentUser();

        if (next.originalPath) {
            // Redirect non-logged in users from protected pages
            if (authRequired.includes(next.originalPath) && !user) {
                event.preventDefault(); //stop navigation
                alert('Please log in to access this page.');
                $location.path('/login');
            }

            // Restrict admin pages
            if (adminPages.includes(next.originalPath) && (!user || !user.isAdmin)) {
                event.preventDefault();
                alert('Access denied! Admins only.');
                $location.path('/login');
            }

            // Redirect logged-in users away from login/signup
            if (publicPages.includes(next.originalPath) && user) {
                event.preventDefault();
                if (user.isAdmin) {
                    $location.path('/admin'); 
                } else {
                    $location.path('/products'); 
                }
            }
        }
    });
});

