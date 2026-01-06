<?php
include_once("db.php");

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
    echo json_encode(["error" => "Invalid JSON"]);
    exit;
}

$userId   = $data['idUser'];
$products = $data['product'];
$total    = $data['total'];

try {
    $pdo->beginTransaction();

    // 1️⃣ إنشاء order
    $stmt = $pdo->prepare("INSERT INTO orders (user_id, total) VALUES (?, ?)");
    $stmt->execute([$userId, $total]);

    $orderId = $pdo->lastInsertId();

    // 2️⃣ loop على products
    foreach ($products as $p) {
        $productId = $p['id'];
        $qty       = $p['quantity'];

        // 🔍 تحقق من stock
        $stmt = $pdo->prepare("SELECT quantity FROM products WHERE id = ?");
        $stmt->execute([$productId]);
        $product = $stmt->fetch();

        if (!$product || $product['quantity'] < $qty) {
            throw new Exception("Stock not enough for product ID $productId");
        }

        // ➖ نقص quantity
        $stmt = $pdo->prepare(
            "UPDATE products SET quantity = quantity - ? WHERE id = ?"
        );
        $stmt->execute([$qty, $productId]);

        // 🧾 سجل order_items
        $stmt = $pdo->prepare(
            "INSERT INTO order_items (order_id, product_id, quantity)
             VALUES (?, ?, ?)"
        );
        $stmt->execute([$orderId, $productId, $qty]);
    }

    // ✅ كلشي داز مزيان
    $pdo->commit();

    echo json_encode([
        "success" => true,
        "message" => "Order placed successfully",
        "order_id" => $orderId
    ]);

} catch (Exception $e) {
    $pdo->rollBack();

    echo json_encode([
        "success" => false,
        "error" => $e->getMessage()
    ]);
}
