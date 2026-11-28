<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method Not Allowed']);
    exit;
}

$raw = file_get_contents('php://input');
$payload = json_decode($raw, true);

if (!is_array($payload)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Invalid JSON payload']);
    exit;
}

$df = $payload['dataFactoryInput'] ?? [];
$spark = $payload['sparkComputeInput'] ?? [];
$pbi = $payload['powerBiInput'] ?? [];

$monthlyPipelines = (float)($df['monthlyPipelines'] ?? 0);
$avgActivities = (float)($df['avgActivities'] ?? 0);
$dataVolumeGb = (float)($df['dataVolumeGb'] ?? 0);

$totalNodes = (float)($spark['totalNodes'] ?? 0);
$vCoresPerNode = (float)($spark['vCoresPerNode'] ?? 0);
$dailyRuntimeHours = (float)($spark['dailyRuntimeHours'] ?? 0);

$peakConcurrentUsers = (float)($pbi['peakConcurrentUsers'] ?? 0);
$queryComplexityScale = (float)($pbi['queryComplexityScale'] ?? 1);

// Formula parity with server.ts and api/v1/capacity-evaluation.ts
$dfCu = ($monthlyPipelines / 730) * $avgActivities * 0.005 + ($dataVolumeGb * 0.002);
$sparkCu = $totalNodes * $vCoresPerNode * ($dailyRuntimeHours / 24) * 0.5;
$pbiCu = $peakConcurrentUsers * ($queryComplexityScale * 0.2);

$calculatedCuBaseline = $dfCu + $sparkCu + $pbiCu;

$skus = [
    ['name' => 'F2', 'cu' => 2, 'price' => 0.36],
    ['name' => 'F4', 'cu' => 4, 'price' => 0.72],
    ['name' => 'F8', 'cu' => 8, 'price' => 1.44],
    ['name' => 'F16', 'cu' => 16, 'price' => 2.88],
    ['name' => 'F32', 'cu' => 32, 'price' => 5.76],
    ['name' => 'F64', 'cu' => 64, 'price' => 11.52],
    ['name' => 'F128', 'cu' => 128, 'price' => 23.04],
    ['name' => 'F256', 'cu' => 256, 'price' => 46.08],
    ['name' => 'F512', 'cu' => 512, 'price' => 92.16],
    ['name' => 'F1024', 'cu' => 1024, 'price' => 184.32],
    ['name' => 'F2048', 'cu' => 2048, 'price' => 368.64],
];

$requiredSafeCu = $calculatedCuBaseline * 1.5;
$optimizedSku = $skus[0];
$safeSku = $skus[0];

foreach ($skus as $sku) {
    if ($sku['cu'] >= $calculatedCuBaseline && $optimizedSku['cu'] < $calculatedCuBaseline) {
        $optimizedSku = $sku;
    }
    if ($sku['cu'] >= $requiredSafeCu && $safeSku['cu'] < $requiredSafeCu) {
        $safeSku = $sku;
    }
}

if ($calculatedCuBaseline > 2048) {
    $optimizedSku = end($skus);
    $safeSku = end($skus);
}

$payAsYouGoHourlyCost = $optimizedSku['price'];
$payAsYouGoMonthlyEstimate = $payAsYouGoHourlyCost * 730;
$reservedInstanceHourlyCost = $payAsYouGoHourlyCost * 0.59;
$reservedInstanceMonthlyEstimate = $reservedInstanceHourlyCost * 730;
$potentialSavingsMonthly = $payAsYouGoMonthlyEstimate - $reservedInstanceMonthlyEstimate;

$bufferPercent = $calculatedCuBaseline > 0 ? (($optimizedSku['cu'] - $calculatedCuBaseline) / $calculatedCuBaseline) * 100 : 100;
$optimizedTierRiskPercentage = max(0, min(100, (int)round(50 - ($bufferPercent * 2))));

echo json_encode([
    'success' => true,
    'calculatedCuBaseline' => round($calculatedCuBaseline, 2),
    'targetSkuRecommendation' => [
        'safeSkuName' => $safeSku['name'],
        'safeSkuCu' => $safeSku['cu'],
        'costOptimizedSkuName' => $optimizedSku['name'],
        'costOptimizedSkuCu' => $optimizedSku['cu']
    ],
    'financialSummary' => [
        'payAsYouGoHourlyCost' => round($payAsYouGoHourlyCost, 3),
        'payAsYouGoMonthlyEstimate' => round($payAsYouGoMonthlyEstimate, 2),
        'reservedInstanceHourlyCost' => round($reservedInstanceHourlyCost, 3),
        'reservedInstanceMonthlyEstimate' => round($reservedInstanceMonthlyEstimate, 2),
        'potentialSavingsMonthly' => round($potentialSavingsMonthly, 2)
    ],
    'throttlingAnalysis' => [
        'optimizedTierRiskPercentage' => $optimizedTierRiskPercentage,
        'mitigationSmoothingHours' => 24
    ]
]);
