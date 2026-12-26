<?php
header('Content-Type: application/json; charset=utf-8');

$secret = getenv('PAYTRACE_SECRET') ?: 'YOUR_SECRET_KEY';
$rawBody = file_get_contents('php://input');
$headers = function_exists('getallheaders') ? getallheaders() : [];
$norm = [];
foreach ($headers as $k => $v) {
    $norm[strtolower($k)] = $v;
}

if (($norm['authorization'] ?? ($_SERVER['HTTP_AUTHORIZATION'] ?? '')) !== $secret) {
    http_response_code(401);
    echo json_encode(['success' => false, 'message' => 'Unauthorized']);
    exit;
}

$ts = $norm['x-timestamp'] ?? ($_SERVER['HTTP_X_TIMESTAMP'] ?? '');
$sig = $norm['x-signature'] ?? ($_SERVER['HTTP_X_SIGNATURE'] ?? '');
if ($ts !== '' && $sig !== '') {
    $expected = hash_hmac('sha256', $ts . '.' . $rawBody, $secret);
    if (!hash_equals($expected, $sig)) {
        http_response_code(401);
        echo json_encode(['success' => false, 'message' => 'Invalid signature']);
        exit;
    }
}

$data = json_decode($rawBody, true) ?: [];
if (($data['platform'] ?? '') === 'TEST' || ($data['event_type'] ?? '') === 'TEST') {
    echo json_encode(['success' => true, 'message' => 'Test connection verified']);
    exit;
}

error_log("[{$data['platform']}] TrxID: {$data['trx_id']} | Amount: {$data['amount']} from {$data['sender']}");

// Save transaction to database and verify customer order here

echo json_encode(['success' => true, 'message' => 'Payment received']);
