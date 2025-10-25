
        // Global variables
        let allProducts = [];
        let currentProducts = [];
        let cart = JSON.parse(localStorage.getItem('cart')) || [];

        // DOM elements
        const productsContainer = document.getElementById('productsContainer');
        const categoryFilter = document.getElementById('categoryFilter');
        const priceRange = document.getElementById('priceRange');
        const priceValue = document.getElementById('priceValue');
        const loadingSpinner = document.getElementById('loadingSpinner');
        const cartCount = document.getElementById('cartCount');

        // Update cart count
        function updateCartCount() {
            const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
            cartCount.textContent = totalItems;
        }

        // Show loading spinner
        function showLoading() {
            loadingSpinner.style.display = 'block';
        }

        // Hide loading spinner
        function hideLoading() {
            loadingSpinner.style.display = 'none';
        }

        // Fetch products from API
        async function fetchProducts() {
            showLoading();
            try {
                const response = await fetch('https://fakestoreapi.com/products');
                allProducts = await response.json();
                currentProducts = [...allProducts];
                
                // Populate categories
                const categories = [...new Set(allProducts.map(product => product.category))];
                categories.forEach(category => {
                    const option = document.createElement('option');
                    option.value = category;
                    option.textContent = category.charAt(0).toUpperCase() + category.slice(1);
                    categoryFilter.appendChild(option);
                });
                
                renderProducts();
                hideLoading();
            } catch (error) {
                console.error('Error fetching products:', error);
                hideLoading();
                productsContainer.innerHTML = '<p class="text-center text-danger">Failed to load products. Please try again later.</p>';
            }
        }

        // Render products to the DOM
        function renderProducts() {
            productsContainer.innerHTML = '';
            
            if (currentProducts.length === 0) {
                productsContainer.innerHTML = '<p class="text-center">No products found matching your criteria.</p>';
                return;
            }
            
            currentProducts.forEach(product => {
                const productCard = document.createElement('div');
                productCard.className = 'col-md-6 col-lg-4 col-xl-3';
                productCard.innerHTML = `
                    <div class="card product-card h-100">
                        <img src="${product.image}" class="card-img-top product-image" alt="${product.title}">
                        <div class="card-body d-flex flex-column">
                            <h5 class="card-title">${product.title.substring(0, 50)}${product.title.length > 50 ? '...' : ''}</h5>
                            <p class="card-text text-primary fw-bold">$${product.price}</p>
                            <div class="mt-auto">
                                <button class="btn btn-outline-primary w-100 mb-2 view-details" data-id="${product.id}">
                                    View Details
                                </button>
                                <button class="btn btn-primary w-100 add-to-cart" data-id="${product.id}">
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    </div>
                `;
                productsContainer.appendChild(productCard);
            });
            
            // Add event listeners to buttons
            document.querySelectorAll('.view-details').forEach(button => {
                button.addEventListener('click', (e) => {
                    const productId = parseInt(e.target.dataset.id);
                    showProductDetails(productId);
                });
            });
            
            document.querySelectorAll('.add-to-cart').forEach(button => {
                button.addEventListener('click', (e) => {
                    const productId = parseInt(e.target.dataset.id);
                    addToCart(productId);
                });
            });
        }

        // Show product details in modal
        function showProductDetails(productId) {
            const product = allProducts.find(p => p.id === productId);
            if (!product) return;
            
            document.getElementById('modalProductTitle').textContent = product.title;
            document.getElementById('modalProductImage').src = product.image;
            document.getElementById('modalProductName').textContent = product.title;
            document.getElementById('modalProductDescription').textContent = product.description;
            document.getElementById('modalProductPrice').textContent = `$${product.price}`;
            
            // Set up add to cart button in modal
            const modalAddToCart = document.getElementById('modalAddToCart');
            modalAddToCart.onclick = () => addToCart(productId);
            
            // Show modal
            const productModal = new bootstrap.Modal(document.getElementById('productModal'));
            productModal.show();
        }

        // Add product to cart
        function addToCart(productId) {
            const product = allProducts.find(p => p.id === productId);
            if (!product) return;
            
            const existingItem = cart.find(item => item.id === productId);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    id: product.id,
                    title: product.title,
                    price: product.price,
                    image: product.image,
                    quantity: 1
                });
            }
            
            // Update localStorage
            localStorage.setItem('cart', JSON.stringify(cart));
            
            // Update cart count
            updateCartCount();
            
            // Show success message
            const toast = document.createElement('div');
            toast.className = 'toast align-items-center text-white bg-success border-0 position-fixed bottom-0 end-0 m-3';
            toast.setAttribute('role', 'alert');
            toast.innerHTML = `
                <div class="d-flex">
                    <div class="toast-body">
                        Product added to cart!
                    </div>
                    <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
                </div>
            `;
            document.body.appendChild(toast);
            
            const bsToast = new bootstrap.Toast(toast);
            bsToast.show();
            
            // Remove toast after it's hidden
            toast.addEventListener('hidden.bs.toast', () => {
                document.body.removeChild(toast);
            });
        }

        // Filter products by category
        function filterByCategory() {
            const selectedCategory = categoryFilter.value;
            
            if (selectedCategory === 'all') {
                currentProducts = [...allProducts];
            } else {
                currentProducts = allProducts.filter(product => product.category === selectedCategory);
            }
            
            filterByPrice();
        }

        // Filter products by price
        function filterByPrice() {
            const maxPrice = parseInt(priceRange.value);
            currentProducts = currentProducts.filter(product => product.price <= maxPrice);
            renderProducts();
        }

        // Initialize the page
        function init() {
            updateCartCount();
            fetchProducts();
            
            // Event listeners
            categoryFilter.addEventListener('change', filterByCategory);
            priceRange.addEventListener('input', () => {
                priceValue.textContent = `$0 - $${priceRange.value}`;
                filterByPrice();
            });
        }

        // Start the application
        document.addEventListener('DOMContentLoaded', init);