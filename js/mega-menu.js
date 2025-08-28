// JavaScript: این کد را قبل از </body> قرار دهید
document.addEventListener('DOMContentLoaded', function() {
    // باز/بسته شدن مگا منو در موبایل
    const megamenuToggle = document.querySelector('.has-megamenu > a');
    
    if (window.innerWidth <= 768) {
      megamenuToggle.addEventListener('click', function(e) {
        e.preventDefault();
        const megamenu = this.parentElement.querySelector('.megamenu');
        megamenu.style.display = megamenu.style.display === 'block' ? 'none' : 'block';
      });
    }
    
    // بستن مگا منو هنگام کلیک خارج
    document.addEventListener('click', function(e) {
      if (!e.target.closest('.has-megamenu')) {
        document.querySelectorAll('.megamenu').forEach(menu => {
          menu.style.display = 'none';
        });
      }
    });
  });