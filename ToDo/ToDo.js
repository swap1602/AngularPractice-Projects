var app = angular.module("todoApp", ["ngRoute"]);

// ---------------- ROUTING ----------------
app.config(function($routeProvider) {
  $routeProvider
    .when("/add", {
      templateUrl: "todoAdd.html",
      controller: "AddController"
    })
    .when("/pending", {
      templateUrl: "todoPending.html",
      controller: "PendingController"
    })
    .when("/completed", {
      templateUrl: "todoCompleted.html",
      controller: "CompletedController"
    })
    .otherwise({
      redirectTo: "/add"
    });
});

// ---------------- SERVICE ----------------
app.factory("TaskService", function() {
  const STORAGE_KEY = "tasks";

  function loadTasks() {
    let data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  function saveTasks(tasks) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }

  return {
    getTasks: function() {
      return loadTasks();
    },
    addTask: function(task) {
      let tasks = loadTasks();
      tasks.push(task);
      saveTasks(tasks);
    },
    deleteTask: function(task) {
      let tasks = loadTasks();
      let index = tasks.findIndex(t =>
        t.name === task.name &&
        t.priority === task.priority &&
        t.due === task.due
      );
      if (index > -1) {
        tasks.splice(index, 1);
        saveTasks(tasks);
      }
    },
    updateTask: function(task) {
      let tasks = loadTasks();
      let index = tasks.findIndex(t =>
        t.name === task.name &&
        t.priority === task.priority &&
        t.due === task.due
      );
      if (index > -1) {
        tasks[index] = task;
        saveTasks(tasks);
      }
    }
  };
});

// ---------------- CONTROLLERS ----------------
app.controller("AddController", function($scope, TaskService) {
  $scope.newPriority = "Medium";

  $scope.addTask = function() {
    if ($scope.newTask && $scope.newDue) {
      TaskService.addTask({
        name: $scope.newTask,
        priority: $scope.newPriority,
        due: new Date($scope.newDue).toISOString(), // save as ISO string
        done: false
      });
      $scope.newTask = "";
      $scope.newPriority = "Medium";
      $scope.newDue = "";
      alert("Task added successfully!");
    }
  };
});

app.controller("PendingController", function($scope, TaskService) {
  function load() {
    $scope.tasks = TaskService.getTasks().filter(t => !t.done);
  }
  load();

  $scope.toggleTask = function(task) {
    task.done = true;
    TaskService.updateTask(task);
    load();
  };

  $scope.deleteTask = function(task) {
    TaskService.deleteTask(task);
    load();
  };
});

app.controller("CompletedController", function($scope, TaskService) {
//Sync tasks
  function load() {
    $scope.tasks = TaskService.getTasks().filter(t => t.done);
  }
  load();

  $scope.toggleTask = function(task) {
    task.done = false;
    TaskService.updateTask(task);
    load();
  };

  $scope.deleteTask = function(task) {
    TaskService.deleteTask(task);
    load();
  };
});
