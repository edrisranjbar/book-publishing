
        document.addEventListener('DOMContentLoaded', function() {
            // ذخیره‌سازی داده‌ها
            let cart = JSON.parse(localStorage.getItem('cart')) || [];
            let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
            
            // المنت‌های اصلی
            const productsPage = document.getElementById('products-page');
            const favoritesPage = document.getElementById('favorites-page');
            const cartPage = document.getElementById('cart-page');
            
            // دکمه‌های بازگشت
            document.getElementById('back-btn-favorites').addEventListener('click', () => showPage('products'));
            document.getElementById('back-btn-cart').addEventListener('click', () => showPage('products'));
            
            // دکمه تکمیل خرید
            document.getElementById('checkout-btn').addEventListener('click', checkout);
            
            // مدیریت کلیک روی کارت محصول
            document.querySelectorAll('.shopping-card').forEach(card => {
                card.addEventListener('click', function(e) {
                    // اگر کاربر روی دکمه‌های داخل کارت کلیک کرده باشد، از اجرای این تابع جلوگیری می‌کنیم
                    if (e.target.closest('.action-buttons')) {
                        return;
                    }
                    
                    const productId = this.getAttribute('data-product-id');
                    window.location.href = `product.html?id=${productId}`;
                });
            });
            
            // مدیریت کلیک روی دکمه علاقه‌مندی
            document.querySelectorAll('.wishlist-btn').forEach(btn => {
                btn.addEventListener('click', function(e) {
                    e.preventDefault();
                    e.stopPropagation(); // جلوگیری از انتشار رویداد به والد
                    
                    const productId = this.getAttribute('data-id');
                    toggleFavorite(productId, this);
                });
            });
            
            // مدیریت کلیک روی دکمه سبد خرید
            document.querySelectorAll('.cart-btn').forEach(btn => {
                btn.addEventListener('click', function(e) {
                    e.preventDefault();
                    e.stopPropagation(); // جلوگیری از انتشار رویداد به والد
                    
                    const productId = this.getAttribute('data-id');
                    addToCart(productId);
                });
            });
            
            // تابع تغییر وضعیت علاقه‌مندی
            function toggleFavorite(productId, element) {
                const index = favorites.indexOf(productId);
                
                if (index === -1) {
                    favorites.push(productId);
                    element.classList.add('active');
                    showNotification('محصول به علاقه‌مندی‌ها اضافه شد');
                } else {
                    favorites.splice(index, 1);
                    element.classList.remove('active');
                    showNotification('محصول از علاقه‌مندی‌ها حذف شد');
                }
                
                localStorage.setItem('favorites', JSON.stringify(favorites));
                updateFavoritesBadge();
                
                // اگر در صفحه علاقه‌مندی‌ها هستیم، صفحه را به روز کنیم
                if (favoritesPage.style.display === 'block') {
                    renderFavorites();
                }
            }
            
            // تابع افزودن به سبد خرید
            function addToCart(productId) {
                const existingItem = cart.find(item => item.id === productId);
                
                if (existingItem) {
                    existingItem.quantity += 1;
                } else {
                    cart.push({
                        id: productId,
                        quantity: 1,
                        name: document.querySelector(`.shopping-card[data-product-id="${productId}"] .title p`).textContent,
                        price: parseInt(document.querySelector(`.shopping-card[data-product-id="${productId}"] .price`).textContent.replace(/\D/g, '')),
                        image: document.querySelector(`.shopping-card[data-product-id="${productId}"] img`).src
                    });
                }
                
                localStorage.setItem('cart', JSON.stringify(cart));
                showNotification('محصول به سبد خرید اضافه شد');
                updateCartBadge();
                
                // اگر در صفحه سبد خرید هستیم، صفحه را به روز کنیم
                if (cartPage.style.display === 'block') {
                    renderCart();
                }
            }
            
            // تابع نمایش نوتیفیکیشن
            function showNotification(message) {
                const notification = document.getElementById('notification');
                notification.textContent = message;
                notification.classList.add('show');
                
                setTimeout(() => {
                    notification.classList.remove('show');
                }, 3000);
            }
            
            // تابع به روزرسانی نشانگر تعداد علاقه‌مندی‌ها
            function updateFavoritesBadge() {
                // در اینجا می‌توانید نشانگر تعداد علاقه‌مندی‌ها را به روز کنید
                console.log('تعداد علاقه‌مندی‌ها:', favorites.length);
            }
            
            // تابع به روزرسانی نشانگر تعداد سبد خرید
            function updateCartBadge() {
                // در اینجا می‌توانید نشانگر تعداد سبد خرید را به روز کنید
                const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
                console.log('تعداد آیتم‌های سبد خرید:', totalItems);
            }
            
            // تابع نمایش صفحه‌های مختلف
            function showPage(page) {
                productsPage.style.display = page === 'products' ? 'block' : 'none';
                favoritesPage.style.display = page === 'favorites' ? 'block' : 'none';
                cartPage.style.display = page === 'cart' ? 'block' : 'none';
                
                if (page === 'favorites') {
                    renderFavorites();
                } else if (page === 'cart') {
                    renderCart();
                }
            }
            
            // تابع رندر علاقه‌مندی‌ها
            function renderFavorites() {
                const container = document.getElementById('favorites-container');
                const empty = document.getElementById('empty-favorites');
                
                container.innerHTML = '';
                
                if (favorites.length === 0) {
                    empty.style.display = 'block';
                    return;
                }
                
                empty.style.display = 'none';
                
                favorites.forEach(productId => {
                    // در اینجا باید اطلاعات محصول را از طریق productId پیدا کنید
                    // و یک کارت محصول برای نمایش در صفحه علاقه‌مندی‌ها ایجاد کنید
                    const productCard = document.querySelector(`.shopping-card[data-product-id="${productId}"]`);
                    if (productCard) {
                        const clone = productCard.cloneNode(true);
                        container.appendChild(clone);
                    }
                });
            }
            
            // تابع رندر سبد خرید
            function renderCart() {
                const container = document.getElementById('cart-container');
                const empty = document.getElementById('empty-cart');
                const subtotalEl = document.getElementById('subtotal');
                const discountEl = document.getElementById('discount');
                const totalEl = document.getElementById('total');
                
                container.innerHTML = '';
                
                if (cart.length === 0) {
                    empty.style.display = 'block';
                    document.getElementById('cart-summary').style.display = 'none';
                    return;
                }
                
                empty.style.display = 'none';
                document.getElementById('cart-summary').style.display = 'block';
                
                let subtotal = 0;
                
                cart.forEach(item => {
                    const itemTotal = item.price * item.quantity;
                    subtotal += itemTotal;
                    
                    const cartItem = document.createElement('div');
                    cartItem.className = 'cart-item';
                    cartItem.innerHTML = `
                        <img src="${item.image}" alt="${item.name}">
                        <div class="cart-item-details">
                            <h4>${item.name}</h4>
                            <div class="cart-item-price">${item.price.toLocaleString()} تومان</div>
                            <div class="cart-item-quantity">
                                <button class="quantity-btn" data-action="decrease" data-id="${item.id}">-</button>
                                <span>${item.quantity}</span>
                                <button class="quantity-btn" data-action="increase" data-id="${item.id}">+</button>
                            </div>
                        </div>
                        <button class="remove-btn" data-id="${item.id}">حذف</button>
                    `;
                    
                    container.appendChild(cartItem);
                });
                
                const discount = 0; // در اینجا می‌توانید محاسبه تخفیف را انجام دهید
                const total = subtotal - discount;
                
                subtotalEl.textContent = `${subtotal.toLocaleString()} تومان`;
                discountEl.textContent = `${discount.toLocaleString()} تومان`;
                totalEl.textContent = `${total.toLocaleString()} تومان`;
            }
            
            // تابع تکمیل خرید
            function checkout() {
                alert('خرید شما با موفقیت تکمیل شد!');
                cart = [];
                localStorage.setItem('cart', JSON.stringify(cart));
                updateCartBadge();
                renderCart();
            }
            
            // مقداردهی اولیه
            updateFavoritesBadge();
            updateCartBadge();
            
            // بررسی وضعیت علاقه‌مندی‌ها برای دکمه‌ها
            document.querySelectorAll('.wishlist-btn').forEach(btn => {
                const productId = btn.getAttribute('data-id');
                if (favorites.includes(productId)) {
                    btn.classList.add('active');
                }
            });
            
            // شروع تایمر پیشنهاد شگفت‌انگیز
            startCountdown();
            
            function startCountdown() {
                const hoursEl = document.getElementById('hours');
                const minutesEl = document.getElementById('minutes');
                const secondsEl = document.getElementById('seconds');
                
                let hours = 19;
                let minutes = 15;
                let seconds = 55;
                
                setInterval(() => {
                    seconds--;
                    
                    if (seconds < 0) {
                        seconds = 59;
                        minutes--;
                        
                        if (minutes < 0) {
                            minutes = 59;
                            hours--;
                            
                            if (hours < 0) {
                                hours = 0;
                                minutes = 0;
                                seconds = 0;
                            }
                        }
                    }
                    
                    hoursEl.textContent = hours.toString().padStart(2, '0');
                    minutesEl.textContent = minutes.toString().padStart(2, '0');
                    secondsEl.textContent = seconds.toString().padStart(2, '0');
                }, 1000);
            }
        });
