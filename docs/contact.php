<?php
/**
 * KhaoPio Mast Raho — enquiry form handler.
 * Loads settings from config.php ONE LEVEL ABOVE public_html.
 * Success -> thank-you.html. Failure -> contact.html?status=error&reason=...
 */
declare(strict_types=1);

function back(string $reason): void {
    header('Location: contact.html?status=error&reason=' . rawurlencode($reason), true, 303);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Location: contact.html', true, 303);
    exit;
}

$configFile = dirname(__DIR__) . '/config.php';
if (!is_file($configFile)) {
    error_log('contact.php: config.php not found above public_html');
    back('send');
}
$config = require $configFile;

/* ---------- Spam checks ---------- */
if (!empty($_POST['website'])) {            // honeypot filled = bot
    back('spam');
}
$ts = (int)($_POST['form_ts'] ?? 0);
if ($ts > 0 && (time() - $ts) < 3) {        // submitted faster than a human can
    back('spam');
}

/* ---------- Rate limit: N per IP per hour, stored outside public_html ---------- */
$limitDir = dirname(__DIR__) . '/form-ratelimit';
if (!is_dir($limitDir)) {
    @mkdir($limitDir, 0700, true);
}
$ipKey = hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? 'unknown') . 'kpmr');
$limitFile = $limitDir . '/' . $ipKey . '.json';
$now = time();
$hits = [];
if (is_file($limitFile)) {
    $hits = json_decode((string)file_get_contents($limitFile), true) ?: [];
    $hits = array_values(array_filter($hits, fn($t) => is_int($t) && $t > $now - 3600));
}
if (count($hits) >= (int)($config['rate_limit'] ?? 5)) {
    back('rate');
}

/* ---------- Validation (server side, always) ---------- */
$clean = fn(string $k, int $max) => mb_substr(trim((string)($_POST[$k] ?? '')), 0, $max);
$oneLine = fn(string $v) => str_replace(["\r", "\n", "%0a", "%0d"], ' ', $v);

$name    = $oneLine($clean('name', 80));
$phone   = $oneLine($clean('phone', 20));
$email   = $oneLine($clean('email', 120));
$type    = $oneLine($clean('type', 40));
$date    = $oneLine($clean('date', 10));
$guests  = $clean('guests', 3);
$message = $clean('message', 2000);
$consent = ($_POST['consent'] ?? '') === 'yes';

$types = ['Table reservation', 'Takeaway order', 'Party booking', 'Catering', 'Something else'];
$ok = mb_strlen($name) >= 2
    && preg_match('/^[+\d][\d\s-]{8,15}$/', $phone)
    && ($email === '' || filter_var($email, FILTER_VALIDATE_EMAIL))
    && in_array($type, $types, true)
    && ($date === '' || preg_match('/^\d{4}-\d{2}-\d{2}$/', $date))
    && ($guests === '' || (ctype_digit($guests) && (int)$guests >= 1 && (int)$guests <= 200))
    && mb_strlen($message) >= 5
    && $consent;
if (!$ok) {
    back('validation');
}

/* ---------- Compose ---------- */
$site = (string)($config['site_name'] ?? 'Website');
$subject = $oneLine("[$site] $type — $name");
$body = "New enquiry from the website\n\n"
      . "Name:    $name\nPhone:   $phone\nEmail:   " . ($email ?: '-') . "\n"
      . "Type:    $type\nDate:    " . ($date ?: '-') . "\nGuests:  " . ($guests ?: '-') . "\n\n"
      . "Message:\n$message\n\n"
      . "Sent: " . date('Y-m-d H:i') . "\n";

/* ---------- Send: PHPMailer over SMTP, else mail() ---------- */
$sent = false;
$autoload = __DIR__ . '/vendor/autoload.php';
$manual   = __DIR__ . '/vendor/PHPMailer/src/PHPMailer.php';
if (!empty($config['smtp_host'])) {
    if (is_file($autoload)) {
        require $autoload;
    } elseif (is_file($manual)) {
        require $manual;
        require __DIR__ . '/vendor/PHPMailer/src/SMTP.php';
        require __DIR__ . '/vendor/PHPMailer/src/Exception.php';
    }
}
if (!empty($config['smtp_host']) && class_exists('PHPMailer\\PHPMailer\\PHPMailer')) {
    try {
        $mail = new PHPMailer\PHPMailer\PHPMailer(true);
        $mail->isSMTP();
        $mail->Host       = (string)$config['smtp_host'];
        $mail->Port       = (int)$config['smtp_port'];
        $mail->SMTPAuth   = true;
        $mail->SMTPSecure = (string)$config['smtp_secure'];
        $mail->Username   = (string)$config['smtp_username'];
        $mail->Password   = (string)$config['smtp_password'];
        $mail->CharSet    = 'UTF-8';
        $mail->setFrom((string)$config['from_email'], $site);
        $mail->addAddress((string)$config['recipient']);
        if ($email !== '') {
            $mail->addReplyTo($email, $name);
        }
        $mail->Subject = $subject;
        $mail->Body    = $body;
        $sent = $mail->send();
    } catch (Throwable $e) {
        error_log('contact.php SMTP error: ' . $e->getMessage());
        $sent = false;
    }
} else {
    $headers = 'From: ' . $oneLine($site) . ' <' . $oneLine((string)$config['from_email']) . ">\r\n"
             . ($email !== '' ? 'Reply-To: ' . $email . "\r\n" : '')
             . "Content-Type: text/plain; charset=UTF-8\r\n";
    $sent = @mail((string)$config['recipient'], '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, $headers);
}

if (!$sent) {
    back('send');
}

$hits[] = $now;
@file_put_contents($limitFile, json_encode($hits), LOCK_EX);

header('Location: thank-you.html', true, 303);
exit;
