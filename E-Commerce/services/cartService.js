app.factory('CartService', function($q, $window) {
  const KEY = 'ecom_carts';

  function load() {
    const json = $window.localStorage.getItem(KEY);
    return json ? JSON.parse(json) : {};
  }

  function save(carts) {
    $window.localStorage.setItem(KEY, JSON.stringify(carts));
  }

  return {
    addItem: function(username, product, quantity) {
      return $q(function(resolve) {
        quantity = quantity || 1;
        const carts = load();
        if (!carts[username]) carts[username] = [];

        let existing = carts[username].find(p => p.id === product.id);
        if (existing) {
          existing.quantity += quantity;
          existing.totalPrice = existing.price * existing.quantity;
        } else {
          carts[username].push({
            id: product.id,
            title: product.title,
            price: product.price,
            quantity: quantity,
            totalPrice: product.price * quantity
          });
        }
        save(carts);
        resolve();
      });
    },

    getCart: function(username) {
      const carts = load();
      return $q.resolve(carts[username] || []);
    },

    clearCart: function(username) {
      return $q(function(resolve) {
        const carts = load();
        carts[username] = [];
        save(carts);
        resolve();
      });
    }
  };
});
