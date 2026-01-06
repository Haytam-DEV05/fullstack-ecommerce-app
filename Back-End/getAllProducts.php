<?php
include("db.php");

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: *");
header("Access-Control-Allow-Headers: Content-Type");

$id = isset($_GET['id']) ? intval($_GET['id']) : 0;

$sql = $id > 0
    ? "SELECT * FROM products WHERE id = :id"
    : "SELECT * FROM products";

$stmt = $pdo->prepare($sql);

if ($id > 0) {
    $stmt->bindParam(':id', $id, PDO::PARAM_INT);
}

$stmt->execute();
$products = $stmt->fetchAll(PDO::FETCH_ASSOC);

echo json_encode($products, );

?>