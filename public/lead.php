<?php
// Receives the website form and makes a lead in the CRM. The secret key is NOT here: it lives in ghl-key.php,
// one folder above the public website folder, where no visitor can open it.
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

function finish($code, $why = '') {
    http_response_code($code);
    echo json_encode(['ok' => $code === 200, 'why' => $why]);
    exit;
}
function box($name, $max) {
    $v = isset($_POST[$name]) && is_string($_POST[$name]) ? $_POST[$name] : '';
    if (strlen($v) > $max * 4 || !preg_match('//u', $v)) return '';
    $v = trim(preg_replace('/[\x00-\x1F\x7F<>]+/u', ' ', $v));
    return preg_match('/^.{0,' . $max . '}/us', $v, $m) ? $m[0] : '';
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') finish(405, 'post only');
$from = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($from !== '' && parse_url($from, PHP_URL_HOST) !== explode(':', $_SERVER['HTTP_HOST'] ?? '')[0]) finish(403, 'other site');

$name = box('name', 80);
$phone = box('phone', 24);
$email = box('email', 120);
$service = box('service', 20);
$label = box('label', 60);
$page = box('page', 120);
$choices = ['social' => 'Social Media', 'content' => 'Video Marketing', 'web' => 'Other', 'calls' => 'Other', 'events' => 'Other', 'ads' => 'Paid Ads', 'unsure' => 'Other'];
if (box('extra_line', 200) !== '' || (int) box('took', 12) < 1500) finish(400, 'robot');
if (strlen($name) < 2 || !preg_match('/^\+[1-9]\d{7,14}$/', $phone) || !filter_var($email, FILTER_VALIDATE_EMAIL) || !isset($choices[$service])) finish(422, 'check the boxes');

// at most 10 tries an hour from one place, and 80 an hour in total
$now = time();
foreach ([['ip' . ($_SERVER['REMOTE_ADDR'] ?? ''), 10], ['all', 80]] as $limit) {
    $file = sys_get_temp_dir() . '/sc-lead-' . hash('sha256', __DIR__ . $limit[0]);
    $h = @fopen($file, 'c+');
    if (!$h) continue;
    flock($h, LOCK_EX);
    $old = array_filter(explode(',', (string) stream_get_contents($h)), function ($t) use ($now) { return (int) $t > $now - 3600; });
    $full = count($old) >= $limit[1];
    if (!$full) { $old[] = $now; ftruncate($h, 0); rewind($h); fwrite($h, implode(',', $old)); }
    flock($h, LOCK_UN);
    fclose($h);
    if ($full) finish(429, 'too many');
}

$keyFile = dirname(__DIR__) . '/ghl-key.php';
$set = is_file($keyFile) ? include $keyFile : null;
if (!is_array($set) || strpos($set['key'] ?? '', 'pit-') !== 0) finish(503, 'not set up');

function crm($path, $data, $key) {
    $c = curl_init('https://services.leadconnectorhq.com' . $path);
    curl_setopt_array($c, [CURLOPT_POST => true, CURLOPT_RETURNTRANSFER => true, CURLOPT_CONNECTTIMEOUT => 5, CURLOPT_TIMEOUT => 8,
        CURLOPT_POSTFIELDS => json_encode($data),
        CURLOPT_HTTPHEADER => ['Authorization: Bearer ' . $key, 'Version: 2021-07-28', 'Content-Type: application/json', 'Accept: application/json']]);
    $body = curl_exec($c);
    $code = (int) curl_getinfo($c, CURLINFO_HTTP_CODE);
    curl_close($c);
    $json = is_string($body) ? json_decode($body, true) : null;
    return [$code, is_array($json) ? $json : []];
}

// 1. the contact (somebody who wrote before is updated, not doubled)
$person = ['locationId' => $set['location'], 'name' => $name, 'phone' => $phone, 'email' => $email, 'source' => 'Website form'];
if (!empty($set['service_field'])) $person['customFields'] = [['id' => $set['service_field'], 'field_value' => $choices[$service]]];
[$code, $made] = crm('/contacts/upsert', $person, $set['key']);
$id = $made['contact']['id'] ?? '';
if ($code >= 300 || $id === '') { error_log('Website form: contact not made, answer ' . $code); finish(502, 'crm'); }

// 2. the tag that marks a web lead. It goes on first, so automations that start with the new lead can already see it
[$code] = crm('/contacts/' . rawurlencode($id) . '/tags', ['tags' => ['web lead']], $set['key']);
if ($code >= 300) error_log('Website form: tag not added, answer ' . $code);

// 3. the lead in the pipeline. The same person can only have one, so "already there" is fine
[$code, $deal] = crm('/opportunities/', ['locationId' => $set['location'], 'pipelineId' => $set['pipeline'], 'pipelineStageId' => $set['stage'], 'contactId' => $id, 'name' => $name . ' - ' . $label, 'status' => 'open'], $set['key']);
if ($code >= 300 && ($deal['code'] ?? '') !== 'OPPORTUNITY_NO_DUPLICATE') error_log('Website form: lead not placed in the pipeline, answer ' . $code);

// 4. a note with exactly what they asked for
crm('/contacts/' . rawurlencode($id) . '/notes', ['body' => "Filled in the website form.\nService: " . $label . "\nPage: " . $page], $set['key']);
finish(200);
