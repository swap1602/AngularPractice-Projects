app.controller("SignupController", function ($scope, $location, StorageService, toaster) {
  $scope.signup = {};

  $scope.register = function () {
    const users = StorageService.getUsers();
    $scope.signup.email = $scope.signup.email.toLowerCase().trim();

    // Duplicate email check
    if (users.some(u => u.email === $scope.signup.email)) {
      toaster.pop('error', "Signup Failed", "Email already registered!");
      return;
    }

    // Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test($scope.signup.email)) {
      alert("Please enter a valid email address!");
      return;
    }
    if ($scope.signup.password !== $scope.signup.confirmPassword) {
      alert("Password and Confirm Password do not match!");
      return;
    }

    const hashedPassword = CryptoJS.SHA256($scope.signup.password).toString();
    $scope.signup.password = hashedPassword;
    $scope.signup.confirmPassword = hashedPassword;

    // Generate userId
    let lastId = parseInt(localStorage.getItem("lastUserId") || "0");
    $scope.signup.userId = lastId + 1;
    localStorage.setItem("lastUserId", $scope.signup.userId);

    // Save user and initialize contacts
    users.push($scope.signup);
    StorageService.saveUsers(users);
    StorageService.ensureContacts($scope.signup.userId);

    toaster.pop('success', "Signup Successful", "You can now login with your credentials!");
    $scope.signup = {};
    $location.path("/login");
  };
});
