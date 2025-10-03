app.factory('ProductService', function ($q, $window) {
    const KEY = 'ecom_products';

    function load() {
        const json = $window.localStorage.getItem(KEY);
        return json ? JSON.parse(json) : [];
    }

    function save(products) {
        $window.localStorage.setItem(KEY, JSON.stringify(products));
    }

    return {
        // List all products
        list: function () {
            return $q.resolve(load());
        },

        // Add a new product
        add: function (product) {
            return $q(function (resolve) {
                const products = load();
                product.id = Date.now(); // unique ID
                products.push(product);
                save(products);
                resolve(product);
            });
        },

        // Update existing product
        update: function (product) {
            return $q(function (resolve, reject) {
                const products = load();
                const idx = products.findIndex(p => p.id === product.id);
                if (idx === -1) return reject('Product not found!');
                products[idx] = product;
                save(products);
                resolve(product);
            });
        },

        // Remove product by ID
        remove: function (id) {
            return $q(function (resolve, reject) {
                const products = load();
                const idx = products.findIndex(p => p.id === id);
                if (idx === -1) return reject('Product not found!');
                products.splice(idx, 1);
                save(products);
                resolve();
            });
        },

        // Add an order request (ensure qty is included)
        addOrderRequest: function (username, cartItems) {
            return $q(function (resolve) {
                const requests = JSON.parse(localStorage.getItem('ecom_requests') || '[]');

                const itemsWithQty = cartItems.map(item => ({
                    id: item.id,
                    title: item.title,
                    price: Number(item.price),
                    quantity: Number(item.quantity) || 1,
                    totalPrice: Number(item.totalPrice) || (Number(item.price) * (Number(item.quantity) || 1))
                }));

                const order = {
                    id: Date.now(),
                    username,
                    items: itemsWithQty,
                    grandTotal: itemsWithQty.reduce((sum, i) => sum + i.totalPrice, 0),
                    status: 'Not Confirmed' // New field
                };

                requests.push(order);
                localStorage.setItem('ecom_requests', JSON.stringify(requests));
                resolve();
            });
        },


        getOrderRequests: function () {
            return $q.resolve(JSON.parse(localStorage.getItem('ecom_requests') || '[]'));
        },

        markOrderComplete: function (requestId) {
            return $q(function (resolve, reject) {
                let requests = JSON.parse(localStorage.getItem('ecom_requests') || '[]');
                let completedOrders = JSON.parse(localStorage.getItem('completed_orders') || '[]');

                const reqIndex = requests.findIndex(r => r.id === requestId);
                if (reqIndex === -1) return reject('Request not found!');

                if (requests[reqIndex].status !== 'Confirmed') {
                    requests[reqIndex].status = 'Confirmed';
                    completedOrders.push({ ...requests[reqIndex] });

                    localStorage.setItem('ecom_requests', JSON.stringify(requests));
                    localStorage.setItem('completed_orders', JSON.stringify(completedOrders));
                }

                resolve();
            });
        },

        getCompletedOrders: function (username) {
            const completedOrders = JSON.parse(localStorage.getItem('completed_orders') || '[]');
            const userOrders = completedOrders.filter(o => o.username === username);
            return $q.resolve(userOrders);
        },

        markOrderCancelled: function (requestId) {
            return $q(function (resolve) {
                let requests = JSON.parse(localStorage.getItem('ecom_requests') || '[]');
                let cancelledOrders = JSON.parse(localStorage.getItem('cancelled_orders') || '[]');

                for (let i = 0; i < requests.length; i++) {
                    if (requests[i].id === requestId) {
                        requests[i].status = 'Cancelled';

                        // check if already exists in cancelledOrders
                        const already = cancelledOrders.find(o => o.id === requestId);
                        if (!already) {
                            cancelledOrders.push({ ...requests[i] });
                        }
                        break;
                    }
                }
                localStorage.setItem('ecom_requests', JSON.stringify(requests));
                localStorage.setItem('cancelled_orders', JSON.stringify(cancelledOrders));
                resolve(cancelledOrders);
            });
        },
        getAllOrders: function () {
            return $q(function (resolve) {
                const requests = JSON.parse(localStorage.getItem('ecom_requests') || '[]');
                const confirmed = JSON.parse(localStorage.getItem('completed_orders') || '[]');
                const cancelled = JSON.parse(localStorage.getItem('cancelled_orders') || '[]');

                // Normalize orders
                function normalize(list) {
                    return (list || []).map(order => {
                        const items = (order.items || []).map(i => ({
                            ...i,
                            quantity: Number(i.quantity) || 1,
                            totalPrice: Number(i.totalPrice) || (Number(i.price) * (Number(i.quantity) || 1))
                        }));
                        const totalPrice = items.reduce((sum, i) => sum + i.totalPrice, 0);
                        return { ...order, items, totalPrice };
                    });
                }

                resolve({
                    pending: normalize(requests.filter(r => r.status !== 'Confirmed' && r.status !== 'Cancelled')),
                    confirmed: normalize(confirmed),
                    cancelled: normalize(cancelled)
                });
            });
        }
    };
});
