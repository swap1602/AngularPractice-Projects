app.directive('fileReader', function() {
  return {
    scope: {
      fileReader: '='
    },
    link: function(scope, element) {
      element.on('change', function(changeEvent) {
        const file = changeEvent.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = function(e) {
          scope.$apply(function() {
            scope.fileReader = e.target.result; // Base64 string
          });
        };
        reader.readAsDataURL(file);
      });
    }
  };
});
