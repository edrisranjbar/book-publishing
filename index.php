<?php
// اتصال به دیتابیس
$servername = "localhost";
$username = "username";
$password = "password";
$dbname = "your_database";

$conn = new mysqli($servername, $username, $password, $dbname);

// بررسی اتصال
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// افزودن محصول به علاقه‌مندی‌ها
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['action']) && $_POST['action'] === 'add_to_wishlist') {
    $user_id = $_POST['user_id'];
    $product_id = $_POST['product_id'];
    
    // بررسی وجود محصول در لیست کاربر
    $check_sql = "SELECT * FROM wishlist WHERE user_id = $user_id AND product_id = $product_id";
    $result = $conn->query($check_sql);
    
    if ($result->num_rows == 0) {
        // افزودن به علاقه‌مندی‌ها
        $sql = "INSERT INTO wishlist (user_id, product_id) VALUES ($user_id, $product_id)";
        
        if ($conn->query($sql) === TRUE) {
            echo json_encode(['status' => 'success', 'message' => 'Product added to wishlist']);
        } else {
            echo json_encode(['status' => 'error', 'message' => 'Error: ' . $conn->error]);
        }
    } else {
        echo json_encode(['status' => 'exists', 'message' => 'Product already in wishlist']);
    }
}

// دریافت لیست علاقه‌مندی‌های کاربر
if ($_SERVER['REQUEST_METHOD'] === 'GET' && isset($_GET['user_id'])) {
    $user_id = $_GET['user_id'];
    
    $sql = "SELECT p.* FROM products p 
            INNER JOIN wishlist w ON p.id = w.product_id 
            WHERE w.user_id = $user_id";
    
    $result = $conn->query($sql);
    
    $wishlist_items = [];
    if ($result->num_rows > 0) {
        while($row = $result->fetch_assoc()) {
            $wishlist_items[] = $row;
        }
    }
    
    echo json_encode($wishlist_items);
}

$conn->close();
?>