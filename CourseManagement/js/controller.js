app.controller("LoginCtrl", function($scope, $rootScope, $location, StorageService) {
  $scope.login = function() {
    const users = StorageService.load("users", []);
    const found = users.find(u => u.username === $scope.username && u.password === $scope.password);

    if (!found) {
      alert("Invalid username or password!");
      return;
    }
    $rootScope.currentUser = found;
    StorageService.save("currentUser", found);

    $location.path("/courses");
  };
});


// Signup
app.controller("SignupCtrl", function($scope, $location, StorageService) {
  $scope.users = StorageService.load("users", []);

  $scope.signup = function() {
    if ($scope.users.find(u => u.username === $scope.username)) {
      alert("Username already exists!");
      return;
    }

    $scope.users.push({ 
      username: $scope.username, 
      password: $scope.password, 
      role: $scope.role 
    });

    StorageService.save("users", $scope.users);

    alert("Signup successful! Please login.");
    
    // clear form
    $scope.username = $scope.password = $scope.role = "";

    // 🔑 redirect to login
    $location.path("/login");
  };
});



// Courses (Student view)
app.controller("CourseCtrl", function($scope, $rootScope, StorageService) {
  $rootScope.courses = StorageService.load("courses", [
    { name:"AngularJS Basics", category:"JS", level:"Beginner" },
    { name:"Spring Boot Intro", category:"Java", level:"Intermediate" },
    { name:"Python Data Science", category:"Python", level:"Advanced" }
  ]);
  $scope.courses = $rootScope.courses;
});

app.controller("ManageCourseCtrl", function($scope, $rootScope, $location, StorageService) {

  // Restrict access
  if (!$rootScope.currentUser || $rootScope.currentUser.role !== "Instructor") {
    alert("Access denied! Instructors only.");
    $location.path("/courses");
    return;
  }

  $scope.courses = $rootScope.courses;

  $scope.addCourse = function(){
    if($scope.newName && $scope.newCategory && $scope.newLevel){
      $scope.courses.push({
        name: $scope.newName, 
        category: $scope.newCategory, 
        level: $scope.newLevel
      });
      StorageService.save("courses", $scope.courses);
      $scope.newName = $scope.newCategory = $scope.newLevel = "";
    }
  };

  $scope.deleteCourse = function(idx){
    $scope.courses.splice(idx, 1);
    StorageService.save("courses", $scope.courses);
  };
});


// Live Class
app.controller("LiveCtrl", function($scope, $interval){
  $scope.time = new Date().toLocaleTimeString();
  $interval(function(){ $scope.time = new Date().toLocaleTimeString(); }, 1000);
  $scope.timer = 0;
  var timerInterval;
  $scope.startTimer = function(){
    if(!timerInterval) timerInterval = $interval(function(){ $scope.timer++; }, 1000);
  };
  $scope.stopTimer = function(){ if(timerInterval){ $interval.cancel(timerInterval); timerInterval=null; } };
  $scope.resetTimer = function(){ $scope.timer=0; $scope.stopTimer(); };
});

// Announcements
app.controller("AnnouncementCtrl", function($scope, $rootScope, StorageService){
  $scope.message = "";
  $scope.logs = StorageService.load("logs", []);
  $scope.broadcast = function(){
    if($scope.message){
      $rootScope.$broadcast("announcement",$scope.message);
      $scope.logs.push("Instructor: "+$scope.message);
      StorageService.save("logs",$scope.logs);
      $scope.message = "";
    }
  };
  $scope.$on("announcement", function(event,msg){
    $scope.logs.push("Student received: "+msg);
    StorageService.save("logs",$scope.logs);
  });
});
