<?php
header('Content-Type: application/json; charset=utf-8');

$conn = new mysqli("localhost", "username", "password", "database_name");
$conn->set_charset("utf8");

if ($conn->connect_error) {
    die(json_encode(['status' => 'error', 'message' => 'Connection failed: ' . $conn->connect_error]));
}

$product_id = isset($_GET['product_id']) ? intval($_GET['product_id']) : 0;

$sql = "SELECT name, rating, text FROM product_reviews WHERE product_id = $product_id ORDER BY id DESC";
$result = $conn->query($sql);

$reviews = [];
while ($row = $result->fetch_assoc()) {
    $reviews[] = $row;
}

echo json_encode(['status' => 'success', 'reviews' => $reviews]);

$conn->close();
?>
