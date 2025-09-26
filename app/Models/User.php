<?php
// JSONデータを受け取る
$data = file_get_contents('php://input');

// 受け取った内容をそのまま返す
header('Content-Type: application/json');
echo json_encode([
    'received' => $data
]);
