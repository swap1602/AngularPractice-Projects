app.controller("UserDetailsController", function ($scope, $rootScope, $location, StorageService) {
  const DEFAULT_IMAGE = "https://cdn-icons-png.flaticon.com/512/149/149071.png";

  const loggedInUser = StorageService.getLoggedInUser();
  if (!loggedInUser) {
    $location.path("/login");
    return;
  }

  $rootScope.loggedInUser = loggedInUser; // update rootScope
  $scope.contacts = StorageService.getContacts(loggedInUser.userId);
  $scope.newUser = {};
  $scope.editIndex = -1;
  $scope.searchText = "";
  $scope.col = "";
  $scope.labelColor = "";

  $scope.test = function () {
    $scope.labelColor = $scope.col;
  };

  // Image upload
  $scope.uploadImage = function (element, isEdit = false) {
    const file = element.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) return alert("Please select a valid image file.");

    const reader = new FileReader();
    reader.onload = function (e) {
      const base64 = e.target.result;
      $scope.$apply(() => {
        if (isEdit) $scope.contacts[$scope.editIndex].image = base64;
        else $scope.newUser.image = base64;
      });
    };
    reader.readAsDataURL(file);
  };

  // Validate contact
  function validateUser(user) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const phoneRegex = /^[0-9]{10}$/;
    if (!user.name || !user.email || !user.phone) return alert("All fields except image are required!");
    if (!emailRegex.test(user.email)) return alert("Please enter a valid email address!");
    if (!phoneRegex.test(user.phone)) return alert("Please enter a valid 10-digit phone number!");
    return true;
  }

  // Add or update contact
  $scope.addUser = function () {
    const isEdit = $scope.editIndex !== -1;
    const userToCheck = isEdit ? $scope.contacts[$scope.editIndex] : $scope.newUser;
    if (!validateUser(userToCheck)) return;

    const duplicate = $scope.contacts.some((c, idx) => (isEdit && idx === $scope.editIndex) ? false : c.email === userToCheck.email || c.phone === userToCheck.phone);
    if (duplicate) return Swal.fire("Duplicate Contact", "A contact with this email or phone already exists!", "warning");

    if (!isEdit) {
      $scope.contacts.push({
        name: $scope.newUser.name,
        email: $scope.newUser.email,
        phone: $scope.newUser.phone,
        image: $scope.newUser.image || DEFAULT_IMAGE
      });
      bootstrap.Modal.getInstance(document.getElementById("addUserModal")).hide();
    } else $scope.editIndex = -1;

    StorageService.saveContacts(loggedInUser.userId, $scope.contacts);
    $scope.newUser = {};
    const fileInput = document.getElementById("userImage");
    if (fileInput) fileInput.value = "";
    if ($scope.addUserForm) { $scope.addUserForm.$setPristine(); $scope.addUserForm.$setUntouched(); }
  };

  $scope.editUser = (index) => $scope.editIndex = index;
  $scope.cancelEdit = () => $scope.editIndex = -1;

  // Delete contact
  $scope.deleteUser = function (index) {
    Swal.fire({
      title: 'Are you sure?',
      text: "Do you want to delete this contact?",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'No, keep it'
    }).then(result => {
      if (result.isConfirmed) {
        $scope.contacts.splice(index, 1);
        StorageService.saveContacts(loggedInUser.userId, $scope.contacts);
        $scope.$applyAsync();
        Swal.fire({ title: 'Deleted!', text: 'The contact has been deleted.', icon: 'success', timer: 800, showConfirmButton: false });
      }
    });
  };
});
