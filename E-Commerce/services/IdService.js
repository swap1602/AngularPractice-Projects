app.factory('IdService', function() {
  return {
    generateOrderId: function(username) {
      return username + "-" + Date.now() + "-" + Math.floor(Math.random() * 1000);
    }
  };
});
