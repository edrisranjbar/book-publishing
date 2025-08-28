let slideIndex = 1;
let remainingTime = 70000;

function setTime() {
    if (remainingTime == 0) return;
    let h = Math.floor(remainingTime / 3600);
    let m = Math.floor((remainingTime % 3600) / 60);
    let s = (remainingTime % 3600) % 60;
    document.querySelector('#hours').innerHTML = h;
    document.querySelector('#minutes').innerHTML = m;
    document.querySelector('#seconds').innerHTML = s;
}

setInterval(() => {
    remainingTime -= 1;
    setTime();
}, 1000);
  window.addEventListener('DOMContentLoaded', () => {
    const productBar = document.getElementById('productBar');
    let isDown = false;
    let startX;
    let scrollLeft;

    // 🎯 کشیدن با موس
    productBar.addEventListener('mousedown', (e) => {
      isDown = true;
      startX = e.pageX - productBar.offsetLeft;
      scrollLeft = productBar.scrollLeft;
      productBar.style.cursor = 'grabbing';
    });

    productBar.addEventListener('mouseleave', () => {
      isDown = false;
      productBar.style.cursor = 'grab';
    });

    productBar.addEventListener('mouseup', () => {
      isDown = false;
      productBar.style.cursor = 'grab';
    });

    productBar.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - productBar.offsetLeft;
      const walk = (x - startX) * 2;
      productBar.scrollLeft = scrollLeft - walk;
    });

    // 📱 کشیدن با لمس موبایل
    productBar.addEventListener('touchstart', (e) => {
      startX = e.touches[0].pageX - productBar.offsetLeft;
      scrollLeft = productBar.scrollLeft;
    });

    productBar.addEventListener('touchmove', (e) => {
      const x = e.touches[0].pageX - productBar.offsetLeft;
      const walk = (x - startX) * 2;
      productBar.scrollLeft = scrollLeft - walk;
    });

    // ➕ بارگذاری محصولات جدید
    window.loadMoreProducts = function () {
      for (let i = 0; i < 4; i++) {
        const wrapper = document.createElement('div');
        wrapper.className = 'col-lg-3 col-md-4 col-sm-6 col-xs-12';

        const card = document.createElement('div');
        card.className = 'shopping-card';

        card.innerHTML = `
          <div class="img-sec">
            <img src="./images/sh2.png" alt="محصول جدید">
            <span class="hot-offer">جدید</span>
          </div>
          <div class="title">
            <div class="stars">
              <i class="fas fa-star"></i><i class="fas fa-star"></i>
              <i class="fas fa-star"></i><i class="fas fa-star"></i>
            </div>
            <p>محصول جدید ${Math.floor(Math.random() * 100)}</p>
          </div>
          <div class="buttons">
            <span class="price">500 هزار تومان</span>
            <div class="action-buttons">
              <a href="#" class="wishlist-btn"><i class="fas fa-heart"></i><span>علاقه</span></a>
              <a href="#" class="cart-btn"><i class="fas fa-shopping-cart"></i><span>خرید</span></a>
            </div>
          </div>
        `;

        wrapper.appendChild(card);
        productBar.appendChild(wrapper);
      }
    };
  });

  document.addEventListener('DOMContentLoaded', function() {
    // مدیریت کلیک روی کارت محصول
    document.querySelectorAll('.shopping-card').forEach(card => {
        card.addEventListener('click', function(e) {
            // اگر کاربر روی دکمه‌های داخل کارت کلیک کرده باشد، از اجرای این تابع جلوگیری می‌کنیم
            if (e.target.closest('.action-buttons')) {
                return;
            }
            
            const productId = this.closest('.col-lg-3, .col-md-4, .col-sm-6, .col-xs-12').querySelector('.wishlist-btn').getAttribute('data-id');
            window.location.href = `product-details.html?id=${productId}`;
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
        // کد مربوط به علاقه‌مندی‌ها
        console.log('علاقه‌مندی برای محصول', productId);
        element.classList.toggle('active');
    }
    
    // تابع افزودن به سبد خرید
    function addToCart(productId) {
        // کد مربوط به سبد خرید
        console.log('افزودن به سبد خرید محصول', productId);
    }
});