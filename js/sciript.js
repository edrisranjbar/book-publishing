// ارسال نظر به سرور
reviewForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const name = document.getElementById('review-name').value;
    const email = document.getElementById('review-email').value;
    const rating = document.getElementById('review-rating').value;
    const text = document.getElementById('review-text').value;
    const productId = 1; // باید از صفحه دریافت شود
    
    if (rating === '0') {
        alert('لطفا به محصول امتیاز دهید');
        return;
    }
    
    try {
        const response = await fetch('submit_review.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                product_id: productId,
                name: name,
                email: email,
                rating: rating,
                text: text
            })
        });
        
        const result = await response.json();
        
        if (result.status === 'success') {
            // نمایش نظر جدید بدون نیاز به رفرش صفحه
            const newReview = {
                name: name,
                rating: rating,
                text: text,
                date: 'همین الان'
            };
            
            displayReview(newReview);
            
            // ریست فرم
            this.reset();
            stars.forEach(star => {
                star.classList.remove('fas');
                star.classList.add('far');
            });
            ratingInput.value = '0';
            
            alert(result.message);
        } else {
            alert(result.message);
        }
    } catch (error) {
        console.error('Error:', error);
        alert('خطا در ارسال نظر');
    }
});

// دریافت نظرات از سرور
async function loadReviews() {
    const productId = 1; // باید از صفحه دریافت شود
    
    try {
        const response = await fetch(`ebook_viewer/get_reviews.php?product_id=${productId}`);
        const reviews = await response.json();
        
        const reviewsList = document.querySelector('.reviews-list');
        reviewsList.innerHTML = '';
        
        reviews.forEach(review => {
            displayReview({
                name: review.name,
                rating: review.rating,
                text: review.text,
                date: new Date(review.created_at).toLocaleDateString('fa-IR')
            });
        });
    } catch (error) {
        console.error('Error loading reviews:', error);
    }
}

// فراخوانی تابع بارگذاری نظرات هنگام لود صفحه
document.addEventListener('DOMContentLoaded', loadReviews);