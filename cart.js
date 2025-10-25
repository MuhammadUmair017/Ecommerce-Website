
        let cart = JSON.parse(localStorage.getItem('cart')) || [];

        const cartContainer = document.getElementById('cartContainer');
        const totalAmount = document.getElementById('totalAmount');
        const checkoutBtn = document.getElementById('checkoutBtn');

        function renderCart() {
            if (cart.length === 0) {
                cartContainer.innerHTML = `
                    <div class="empty-cart">
                        <i class="bi bi-cart-x display-1 text-muted"></i>
                        <h3 class="mt-3">Your cart is empty</h3>
                        <p class="text-muted">Add some products to your cart to continue shopping.</p>
                        <a href="index.html" class="btn btn-primary">Continue Shopping</a>
                    </div>
                `;
                checkoutBtn.style.display = 'none';
                return;
            }
            
            cartContainer.innerHTML = '';
            let total = 0;
            
            cart.forEach((item, index) => {
                const itemTotal = item.price * item.quantity;
                total += itemTotal;
                
                const cartItem = document.createElement('div');
                cartItem.className = 'card mb-3';
                cartItem.innerHTML = `
                    <div class="card-body">
                        <div class="row align-items-center">
                            <div class="col-md-2">
                                <img src="${item.image}" class="cart-item-image" alt="${item.title}">
                            </div>
                            <div class="col-md-4">
                                <h5 class="card-title">${item.title}</h5>
                            </div>
                            <div class="col-md-2">
                                <p class="card-text">$${item.price}</p>
                            </div>
                            <div class="col-md-2">
                                <div class="quantity-controls">
                                    <button class="btn btn-outline-secondary quantity-btn minus" data-index="${index}">-</button>
                                    <span class="mx-2">${item.quantity}</span>
                                    <button class="btn btn-outline-secondary quantity-btn plus" data-index="${index}">+</button>
                                </div>
                            </div>
                            <div class="col-md-2">
                                <p class="card-text fw-bold">$${itemTotal.toFixed(2)}</p>
                                <button class="btn btn-outline-danger btn-sm delete" data-index="${index}">
                                    <i class="bi bi-trash"></i> Remove
                                </button>
                            </div>
                        </div>
                    </div>
                `;
                cartContainer.appendChild(cartItem);
            });
            
            totalAmount.textContent = `$${total.toFixed(2)}`;
      
            document.querySelectorAll('.plus').forEach(button => {
                button.addEventListener('click', (e) => {
                    const index = parseInt(e.target.dataset.index);
                    updateQuantity(index, 1);
                });
            });
            
            document.querySelectorAll('.minus').forEach(button => {
                button.addEventListener('click', (e) => {
                    const index = parseInt(e.target.dataset.index);
                    updateQuantity(index, -1);
                });
            });
            
            document.querySelectorAll('.delete').forEach(button => {
                button.addEventListener('click', (e) => {
                    const index = parseInt(e.target.dataset.index);
                    removeItem(index);
                });
            });
        }

        // Update item quantity
        function updateQuantity(index, change) {
            cart[index].quantity += change;
            
            if (cart[index].quantity <= 0) {
                cart.splice(index, 1);
            }
            
            localStorage.setItem('cart', JSON.stringify(cart));
            renderCart();
        }

        // Remove item from cart
        function removeItem(index) {
            cart.splice(index, 1);
            localStorage.setItem('cart', JSON.stringify(cart));
            renderCart();
        }

        // Initialize the page
        function init() {
            renderCart();
        }

        // Start the application
        document.addEventListener('DOMContentLoaded', init);