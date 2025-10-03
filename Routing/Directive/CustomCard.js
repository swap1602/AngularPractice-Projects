app.directive("contactCard", function() {
    return {
        restrict: "E",
        scope: {
            contact: "=",
            index: "=",
            editIndex: "=",
            onEdit: "&",
            onDelete: "&",
            onUpdate: "&",
            onCancel: "&",
            onImageUpload: "&"
        },
        template: `
        <div class="card shadow-sm h-100 d-flex flex-column">
            <!-- Display Mode -->
            <div class="card-body text-center flex-grow-1" ng-if="editIndex !== index">
                <img ng-src="{{contact.image || defaultImage}}" class="rounded-circle mb-3 border" width="100" height="100">
                <h5>{{contact.name}}</h5>
                <p class="mb-1"><strong>Email:</strong> {{contact.email}}</p>
                <p class="mb-1"><strong>Phone:</strong> {{contact.phone}}</p>
            </div>

            <!-- Edit Mode -->
            <div class="card-body flex-grow-1" ng-if="editIndex === index">
                <input type="text" class="form-control mb-2" ng-model="contact.name" required placeholder="Name">
                <input type="email" class="form-control mb-2" ng-model="contact.email" required placeholder="Email">
                <input type="text" class="form-control mb-2" ng-model="contact.phone" required placeholder="Phone (10 digits)">
                <input type="file" class="form-control mb-2" accept="image/*" 
                       onchange="angular.element(this).scope().onImageUpload({$event: this, isEdit:true})">
            </div>

            <!-- Card Footer -->
            <div class="card-footer text-center" ng-if="editIndex !== index">
                <button class="btn btn-primary btn-sm me-2 mb-1" ng-click="onEdit({index:index})">Edit</button>
                <button class="btn btn-danger btn-sm me-2 mb-1" ng-click="onDelete({index:index})">Delete</button>
            </div>
            <div class="card-footer text-center d-flex justify-content-between" ng-if="editIndex === index">
                <button class="btn btn-success btn-sm" ng-click="onUpdate({index:index})">Update</button>
                <button class="btn btn-secondary btn-sm" ng-click="onCancel()">Cancel</button>
            </div>
        </div>
        `,
        
        link: function(scope) {
            scope.defaultImage = "https://cdn-icons-png.flaticon.com/512/149/149071.png";
        }
    };
});
