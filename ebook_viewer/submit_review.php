<?php
header('Content-Type: application/json; charset=utf-8');

$conn = new mysqli("localhost", "username", "password", "database_name");
$conn->set_charset("utf8");

if ($conn->connect_error) {
    die(json_encode(['status' => 'error', 'message' => 'Connection failed: ' . $conn->connect_error]));
}

$data = json_decode(file_get_contents('php://input'), true);

if (empty($data['name']) || empty($data['text']) || empty($data['rating']) || empty($data['product_id'])) {
    echo json_encode(['status' => 'error', 'message' => 'لطفا تمام فیلدهای ضروری را پر کنید']);
    exit;
}

$stmt = $conn->prepare("INSERT INTO product_reviews (product_id, name, email, rating, text) VALUES (?, ?, ?, ?, ?)");
$stmt->bind_param("issis", $data['product_id'], $data['name'], $data['email'], $data['rating'], $data['text']);

if ($stmt->execute()) {
    echo json_encode(['status' => 'success', 'message' => 'نظر شما با موفقیت ثبت شد']);
} else {
    echo json_encode(['status' => 'error', 'message' => 'خطا در ثبت نظر']);
}

$stmt->close();
$conn->close();
?>
