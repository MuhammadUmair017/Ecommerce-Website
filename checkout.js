
        // Global variables
        let cart = JSON.parse(localStorage.getItem('cart')) || [];

        // DOM elements
        const orderItems = document.getElementById('orderItems');
        const orderTotal = document.getElementById('orderTotal');
        const checkoutForm = document.getElementById('checkoutForm');
        const successModal = new bootstrap.Modal(document.getElementById('successModal'));

        // Render order summary
        function renderOrderSummary() {
            if (cart.length === 0) {
                orderItems.innerHTML = '<p>Your cart is empty</p>';
                orderTotal.textContent = '$0.00';
                return;
            }
            
            orderItems.innerHTML = '';
            let total = 0;
            
            cart.forEach(item => {
                const itemTotal = item.price * item.quantity;
                total += itemTotal;
                
                const orderItem = document.createElement('div');
                orderItem.className = 'd-flex justify-content-between mb-2';
                orderItem.innerHTML = `
                    <div class="d-flex align-items-center">
                        <img src="${item.image}" class="cart-item-image me-2" alt="${item.title}">
                        <div>
                            <h6 class="mb-0">${item.title.substring(0, 30)}${item.title.length > 30 ? '...' : ''}</h6>
                            <small class="text-muted">Qty: ${item.quantity}</small>
                        </div>
                    </div>
                    <span>$${itemTotal.toFixed(2)}</span>
                `;
                orderItems.appendChild(orderItem);
            });
            
            orderTotal.textContent = `$${total.toFixed(2)}`;
        }

        // Handle form submission
        function handleFormSubmit(e) {
            e.preventDefault();
            
            // In a real application, you would process the payment here
            // For this demo, we'll just show the success modal
            
            // Clear the cart
            localStorage.removeItem('cart');
            
            // Show success modal
            successModal.show();
        }

        // Initialize the page
        function init() {
            renderOrderSummary();
            checkoutForm.addEventListener('submit', handleFormSubmit);
        }

        // Start the application
        document.addEventListener('DOMContentLoaded', init);