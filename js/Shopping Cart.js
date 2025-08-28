// مدیریت سیستم سبد خرید و علاقه‌مندی‌ها
document.addEventListener('DOMContentLoaded', function() {
    // کلاس برای مدیریت سبد خرید
    class CartManager {
        constructor() {
            this.cart = JSON.parse(localStorage.getItem('cart')) || [];
            this.init();
        }
        
        init() {
            this.addEventListeners();
            this.updateCartCount();
        }
        
        // اضافه کردن event listener به دکمه‌های سبد خرید
        addEventListeners() {
            // event delegation برای دکمه‌های سبد خرید
            document.body.addEventListener('click', (e) => {
                // اگر روی دکمه خرید کلیک شده
                if (e.target.closest('.cart-btn')) {
                    const btn = e.target.closest('.cart-btn');
                    const productId = btn.dataset.id;
                    
                    if (productId) {
                        e.preventDefault();
                        this.addToCart(productId);
                    }
                }
                
                // اگر روی لینک سبد خرید کلیک شده
                if (e.target.closest('#cart-link')) {
                    e.preventDefault();
                    this.showCartPage();
                }
                
                // اگر روی دکمه بازگشت کلیک شده
                if (e.target.closest('#back-btn-cart')) {
                    e.preventDefault();
                    this.hideCartPage();
                }
                
                // اگر روی دکمه حذف از سبد خرید کلیک شده
                if (e.target.closest('.remove-from-cart')) {
                    const btn = e.target.closest('.remove-from-cart');
                    const productId = btn.dataset.id;
                    
                    if (productId) {
                        e.preventDefault();
                        this.removeFromCart(productId);
                    }
                }
                
                // اگر روی دکمه تغییر تعداد کلیک شده
                if (e.target.closest('.quantity-btn')) {
                    const btn = e.target.closest('.quantity-btn');
                    const productId = btn.dataset.id;
                    const action = btn.dataset.action;
                    
                    if (productId && action) {
                        e.preventDefault();
                        this.updateQuantity(productId, action);
                    }
                }
                
                // اگر روی دکمه پرداخت کلیک شده
                if (e.target.closest('#checkout-btn')) {
                    e.preventDefault();
                    this.checkout();
                }
            });
        }
        
        // اضافه کردن محصول به سبد خرید
        addToCart(productId) {
            // پیدا کردن اطلاعات محصول
            const productCard = document.querySelector(`.cart-btn[data-id="${productId}"]`).closest('.shopping-card');
            const productInfo = {
                id: productId,
                name: productCard.querySelector('.title p').textContent,
                price: parseInt(productCard.querySelector('.price').textContent.replace(/[^0-9]/g, '')),
                image: productCard.querySelector('.img-sec img').src,
                quantity: 1
            };
            
            const index = this.cart.findIndex(item => item.id === productId);
            
            if (index === -1) {
                // اضافه کردن به سبد خرید
                this.cart.push(productInfo);
                this.showNotification(`"${productInfo.name}" به سبد خرید اضافه شد`);
            } else {
                // افزایش تعداد محصول موجود در سبد خرید
                this.cart[index].quantity += 1;
                this.showNotification(`تعداد "${productInfo.name}" در سبد خرید افزایش یافت`);
            }
            
            // ذخیره در localStorage
            localStorage.setItem('cart', JSON.stringify(this.cart));
            
            // به‌روزرسانی تعداد
            this.updateCartCount();
            
            // اگر در صفحه سبد خرید هستیم، لیست را به روز کنیم
            if (document.getElementById('cart-page').style.display === 'block') {
                this.renderCart();
            }
        }
        
        // حذف از سبد خرید
        removeFromCart(productId) {
            const index = this.cart.findIndex(item => item.id === productId);
            
            if (index !== -1) {
                const productName = this.cart[index].name;
                this.cart.splice(index, 1);
                localStorage.setItem('cart', JSON.stringify(this.cart));
                
                this.updateCartCount();
                this.renderCart();
                this.showNotification(`"${productName}" از سبد خرید حذف شد`);
            }
        }
        
        // تغییر تعداد محصول در سبد خرید
        updateQuantity(productId, action) {
            const index = this.cart.findIndex(item => item.id === productId);
            
            if (index !== -1) {
                if (action === 'increase') {
                    this.cart[index].quantity += 1;
                } else if (action === 'decrease' && this.cart[index].quantity > 1) {
                    this.cart[index].quantity -= 1;
                }
                
                localStorage.setItem('cart', JSON.stringify(this.cart));
                this.renderCart();
            }
        }
        
        // نمایش صفحه سبد خرید
        showCartPage() {
            // پنهان کردن صفحه اصلی
            document.getElementById('products-page').style.display = 'none';
            
            // پنهان کردن صفحه علاقه‌مندی‌ها
            document.getElementById('favorites-page').style.display = 'none';
            
            // نمایش صفحه سبد خرید
            document.getElementById('cart-page').style.display = 'block';
            
            // رندر کردن محصولات در صفحه سبد خرید
            this.renderCart();
        }
        
        // پنهان کردن صفحه سبد خرید
        hideCartPage() {
            // پنهان کردن صفحه سبد خرید
            document.getElementById('cart-page').style.display = 'none';
            
            // نمایش صفحه اصلی
            document.getElementById('products-page').style.display = 'block';
        }
        
        // رندر محصولات در صفحه سبد خرید
        renderCart() {
            const cartContainer = document.getElementById('cart-container');
            const emptyCart = document.getElementById('empty-cart');
            const cartSummary = document.getElementById('cart-summary');
            
            if (this.cart.length === 0) {
                emptyCart.style.display = 'block';
                cartContainer.innerHTML = '';
                cartSummary.style.display = 'none';
                return;
            }
            
            emptyCart.style.display = 'none';
            cartSummary.style.display = 'block';
            
            // ایجاد HTML برای محصولات سبد خرید
            let cartHTML = '';
            let subtotal = 0;
            
            this.cart.forEach(item => {
                const itemTotal = item.price * item.quantity;
                subtotal += itemTotal;
                
                cartHTML += `
                    <div class="cart-item">
                        <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                        <div class="cart-item-details">
                            <div class="cart-item-title">${item.name}</div>
                            <div class="cart-item-price">${item.price.toLocaleString()} تومان</div>
                            <div class="cart-item-quantity">
                                <button class="quantity-btn" data-id="${item.id}" data-action="decrease">-</button>
                                <span class="quantity">${item.quantity}</span>
                                <button class="quantity-btn" data-id="${item.id}" data-action="increase">+</button>
                            </div>
                        </div>
                        <button class="cart-item-remove remove-from-cart" data-id="${item.id}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                `;
            });
            
            cartContainer.innerHTML = cartHTML;
            
            // محاسبه جمع کل و تخفیف
            const discount = subtotal > 500000 ? Math.floor(subtotal * 0.1) : 0; // 10% تخفیف برای خریدهای بالای 500,000 تومان
            const total = subtotal - discount;
            
            // به‌روزرسانی خلاصه سبد خرید
            document.getElementById('subtotal').textContent = subtotal.toLocaleString() + ' تومان';
            document.getElementById('discount').textContent = discount.toLocaleString() + ' تومان';
            document.getElementById('total').textContent = total.toLocaleString() + ' تومان';
        }
        
        // به‌روزرسانی تعداد محصولات در سبد خرید
        updateCartCount() {
            const countElement = document.getElementById('cart-count');
            const totalItems = this.cart.reduce((total, item) => total + item.quantity, 0);
            
            if (countElement) {
                countElement.textContent = totalItems;
                // نمایش یا پنهان کردن badge
                countElement.style.display = totalItems > 0 ? 'block' : 'none';
            }
        }
        
        // پرداخت و تکمیل سفارش
        checkout() {
            if (this.cart.length === 0) {
                this.showNotification('سبد خرید شما خالی است!');
                return;
            }
            
            // شبیه‌سازی پرداخت موفق
            this.showNotification('سفارش شما با موفقیت ثبت شد! به زودی با شما تماس خواهیم گرفت.');
            
            // خالی کردن سبد خرید پس از پرداخت
            this.cart = [];
            localStorage.setItem('cart', JSON.stringify(this.cart));
            this.updateCartCount();
            this.renderCart();
            
            // بازگشت به صفحه اصلی پس از 2 ثانیه
            setTimeout(() => {
                this.hideCartPage();
            }, 2000);
        }
        
        // نمایش اعلان
        showNotification(message) {
            // ایجاد عنصر اعلان
            const notification = document.createElement('div');
            notification.className = 'cart-notification';
            notification.textContent = message;
            
            // استایل‌های اعلان
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: #4CAF50;
                color: white;
                padding: 15px 20px;
                border-radius: 5px;
                z-index: 1000;
                opacity: 0;
                transform: translateY(-20px);
                transition: opacity 0.3s, transform 0.3s;
                max-width: 300px;
            `;
            
            document.body.appendChild(notification);
            
            // نمایش اعلان
            setTimeout(() => {
                notification.style.opacity = '1';
                notification.style.transform = 'translateY(0)';
            }, 100);
            
            // حذف اعلان پس از 3 ثانیه
            setTimeout(() => {
                notification.style.opacity = '0';
                notification.style.transform = 'translateY(-20px)';
                setTimeout(() => {
                    document.body.removeChild(notification);
                }, 300);
            }, 3000);
        }
    }
    
    // کلاس برای مدیریت علاقه‌مندی‌ها
    class FavoritesManager {
        constructor() {
            this.favorites = JSON.parse(localStorage.getItem('favorites')) || [];
            this.init();
        }
        
        init() {
            this.addEventListeners();
            this.updateFavoritesCount();
            this.markExistingFavorites();
        }
        
        // اضافه کردن event listener به دکمه‌های قلب
        addEventListeners() {
            // event delegation برای دکمه‌های قلب
            document.body.addEventListener('click', (e) => {
                // اگر روی دکمه قلب کلیک شده
                if (e.target.closest('.wishlist-btn')) {
                    const btn = e.target.closest('.wishlist-btn');
                    const productId = btn.dataset.id;
                    
                    if (productId) {
                        e.preventDefault();
                        this.toggleFavorite(productId, btn);
                    }
                }
                
                // اگر روی لینک علاقه‌مندی‌ها کلیک شده
                if (e.target.closest('#favorites-link')) {
                    e.preventDefault();
                    this.showFavoritesPage();
                }
                
                // اگر روی دکمه بازگشت کلیک شده
                if (e.target.closest('#back-btn-favorites')) {
                    e.preventDefault();
                    this.hideFavoritesPage();
                }
                
                // اگر روی دکمه حذف از علاقه‌مندی‌ها کلیک شده
                if (e.target.closest('.remove-favorite')) {
                    const btn = e.target.closest('.remove-favorite');
                    const productId = btn.dataset.id;
                    
                    if (productId) {
                        e.preventDefault();
                        this.removeFromFavorites(productId);
                    }
                }
            });
        }
        
        // علامت گذاری محصولاتی که قبلا به علاقه‌مندی‌ها اضافه شده‌اند
        markExistingFavorites() {
            this.favorites.forEach(fav => {
                const heartBtn = document.querySelector(`.wishlist-btn[data-id="${fav.id}"]`);
                if (heartBtn) {
                    heartBtn.classList.add('active');
                    heartBtn.innerHTML = '<i class="fas fa-heart"></i>';
                }
            });
        }
        
        // اضافه یا حذف از علاقه‌مندی‌ها
        toggleFavorite(productId, btn) {
            // پیدا کردن اطلاعات محصول
            const productCard = btn.closest('.shopping-card');
            const productInfo = {
                id: productId,
                name: productCard.querySelector('.title p').textContent,
                price: productCard.querySelector('.price').textContent,
                image: productCard.querySelector('.img-sec img').src,
                description: productCard.querySelector('.title p').textContent
            };
            
            const index = this.favorites.findIndex(fav => fav.id === productId);
            
            if (index === -1) {
                // اضافه کردن به علاقه‌مندی‌ها
                this.favorites.push(productInfo);
                btn.classList.add('active');
                btn.innerHTML = '<i class="fas fa-heart"></i>';
                this.showNotification(`"${productInfo.name}" به علاقه‌مندی‌ها اضافه شد`);
            } else {
                // حذف از علاقه‌مندی‌ها
                this.favorites.splice(index, 1);
                btn.classList.remove('active');
                btn.innerHTML = '<i class="far fa-heart"></i>';
                this.showNotification(`"${productInfo.name}" از علاقه‌مندی‌ها حذف شد`);
            }
            
            // ذخیره در localStorage
            localStorage.setItem('favorites', JSON.stringify(this.favorites));
            
            // به‌روزرسانی تعداد
            this.updateFavoritesCount();
            
            // اگر در صفحه علاقه‌مندی‌ها هستیم، لیست را به روز کنیم
            if (document.getElementById('favorites-page').style.display === 'block') {
                this.renderFavorites();
            }
        }
        
        // حذف از علاقه‌مندی‌ها
        removeFromFavorites(productId) {
            const index = this.favorites.findIndex(fav => fav.id === productId);
            
            if (index !== -1) {
                const productName = this.favorites[index].name;
                this.favorites.splice(index, 1);
                localStorage.setItem('favorites', JSON.stringify(this.favorites));
                
                // به‌روزرسانی دکمه‌های قلب در صفحه اصلی
                const heartBtn = document.querySelector(`.wishlist-btn[data-id="${productId}"]`);
                if (heartBtn) {
                    heartBtn.classList.remove('active');
                    heartBtn.innerHTML = '<i class="far fa-heart"></i>';
                }
                
                this.updateFavoritesCount();
                this.renderFavorites();
                this.showNotification(`"${productName}" از علاقه‌مندی‌ها حذف شد`);
            }
        }
        
        // نمایش صفحه علاقه‌مندی‌ها
        showFavoritesPage() {
            // پنهان کردن صفحه اصلی
            document.getElementById('products-page').style.display = 'none';
            
            // پنهان کردن صفحه سبد خرید
            document.getElementById('cart-page').style.display = 'none';
            
            // نمایش صفحه علاقه‌مندی‌ها
            document.getElementById('favorites-page').style.display = 'block';
            
            // رندر کردن محصولات در صفحه علاقه‌مندی‌ها
            this.renderFavorites();
        }
        
        // پنهان کردن صفحه علاقه‌مندی‌ها
        hideFavoritesPage() {
            // پنهان کردن صفحه علاقه‌مندی‌ها
            document.getElementById('favorites-page').style.display = 'none';
            
            // نمایش صفحه اصلی
            document.getElementById('products-page').style.display = 'block';
        }
        
        // رENDER محصولات در صفحه علاقه‌مندی‌ها
        renderFavorites() {
            const favoritesContainer = document.getElementById('favorites-container');
            const emptyFavorites = document.getElementById('empty-favorites');
            
            if (this.favorites.length === 0) {
                emptyFavorites.style.display = 'block';
                favoritesContainer.innerHTML = '';
                return;
            }
            
            emptyFavorites.style.display = 'none';
            
            // ایجاد HTML برای محصولات علاقه‌مندی
            let favoritesHTML = '';
            this.favorites.forEach(product => {
                favoritesHTML += `
                    <div class="favorite-item">
                        <div class="img-sec">
                            <img src="${product.image}" alt="${product.name}">
                        </div>
                        <div class="title">
                            <p>${product.name}</p>
                        </div>
                        <div class="buttons">
                            <span class="price">${product.price}</span>
                            <button class="cart-btn" data-id="${product.id}">افزودن به سبد</button>
                            <button class="remove-favorite" data-id="${product.id}">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                `;
            });
            
            favoritesContainer.innerHTML = favoritesHTML;
        }
        
        // به‌روزرسانی تعداد علاقه‌مندی‌ها
        updateFavoritesCount() {
            const countElement = document.getElementById('favorites-count');
            if (countElement) {
                countElement.textContent = this.favorites.length;
                // نمایش یا پنهان کردن badge
                countElement.style.display = this.favorites.length > 0 ? 'block' : 'none';
            }
        }
        
        // نمایش اعلان
        showNotification(message) {
            // ایجاد عنصر اعلان
            const notification = document.createElement('div');
            notification.className = 'favorite-notification';
            notification.textContent = message;
            
            // استایل‌های اعلان
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: #FF5252;
                color: white;
                padding: 15px 20px;
                border-radius: 5px;
                z-index: 1000;
                opacity: 0;
                transform: translateY(-20px);
                transition: opacity 0.3s, transform 0.3s;
                max-width: 300px;
            `;
            
            document.body.appendChild(notification);
            
            // نمایش اعلان
            setTimeout(() => {
                notification.style.opacity = '1';
                notification.style.transform = 'translateY(0)';
            }, 100);
            
            // حذف اعلان پس از 3 ثانیه
            setTimeout(() => {
                notification.style.opacity = '0';
                notification.style.transform = 'translateY(-20px)';
                setTimeout(() => {
                    document.body.removeChild(notification);
                }, 300);
            }, 3000);
        }
    }
    
    // مقداردهی اولیه سیستم‌ها
    const cartManager = new CartManager();
    const favoritesManager = new FavoritesManager();
    
    // اضافه کردن استایل‌های CSS مورد نیاز
    const style = document.createElement('style');
    style.textContent = `
        .cart-notification, .favorite-notification {
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            border-radius: 5px;
            z-index: 1000;
            opacity: 0;
            transform: translateY(-20px);
            transition: opacity 0.3s, transform 0.3s;
            max-width: 300px;
        }
        
        .cart-notification {
            background: #4CAF50;
            color: white;
        }
        
        .favorite-notification {
            background: #FF5252;
            color: white;
        }
        
        .show {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
        
        .cart-item, .favorite-item {
            display: flex;
            align-items: center;
            padding: 15px;
            border-bottom: 1px solid #eee;
        }
        
        .cart-item-image, .favorite-item img {
            width: 80px;
            height: 80px;
            object-fit: cover;
            margin-left: 15px;
        }
        
        .cart-item-details {
            flex: 1;
        }
        
        .cart-item-quantity {
            display: flex;
            align-items: center;
            margin-top: 10px;
        }
        
        .quantity-btn {
            width: 30px;
            height: 30px;
            border: 1px solid #ddd;
            background: #f8f8f8;
            cursor: pointer;
        }
        
        .quantity {
            margin: 0 10px;
            font-weight: bold;
        }
        
        .wishlist-btn.active {
            color: #ff4757;
        }
        
        #cart-count, #favorites-count {
            background: #ff4757;
            color: white;
            border-radius: 50%;
            width: 20px;
            height: 20px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 12px;
            position: absolute;
            top: -5px;
            right: -5px;
        }
    `;
    document.head.appendChild(style);
});