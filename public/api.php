<?php
/**
 * Standalone Lead & Direct Gmail SMTP Handler for Sociapa
 * 100% Independent of Laravel admin folder.
 * Delivers submissions directly to:
 * - mail@sociapa.com
 * - dheeraj@sociapa.com
 * - webdev@sociapa.com
 */

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'success' => false,
        'message' => 'Method Not Allowed. Only POST form submissions are accepted.'
    ]);
    exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);
if (!$data || !is_array($data)) {
    $data = $_POST;
}

// Collect valid uploaded files from $_FILES (PDF / DOC / DOCX / PPT / PPTX / ZIP / Images up to 20 MB)
$attachments = [];
$fileErrors = [];
$allowedExts = ['pdf', 'doc', 'docx', 'ppt', 'pptx', 'txt', 'rtf', 'csv', 'xls', 'xlsx', 'zip', 'png', 'jpg', 'jpeg', 'webp'];
$mimeByExt = [
    'pdf'  => 'application/pdf',
    'doc'  => 'application/msword',
    'docx' => 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'ppt'  => 'application/vnd.ms-powerpoint',
    'pptx' => 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'txt'  => 'text/plain',
    'rtf'  => 'application/rtf',
    'csv'  => 'text/csv',
    'xls'  => 'application/vnd.ms-excel',
    'xlsx' => 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'zip'  => 'application/zip',
    'png'  => 'image/png',
    'jpg'  => 'image/jpeg',
    'jpeg' => 'image/jpeg',
    'webp' => 'image/webp',
];
if (!empty($_FILES)) {
    foreach ($_FILES as $fieldName => $fileInfo) {
        if (!is_array($fileInfo)) continue;
        $names = is_array($fileInfo['name']) ? $fileInfo['name'] : [$fileInfo['name']];
        $tmps  = is_array($fileInfo['tmp_name']) ? $fileInfo['tmp_name'] : [$fileInfo['tmp_name']];
        $errs  = is_array($fileInfo['error']) ? $fileInfo['error'] : [$fileInfo['error']];
        $sizes = is_array($fileInfo['size']) ? $fileInfo['size'] : [$fileInfo['size']];

        foreach ($names as $idx => $origName) {
            $errCode = $errs[$idx] ?? UPLOAD_ERR_NO_FILE;
            if ($errCode === UPLOAD_ERR_NO_FILE) continue;
            if ($errCode !== UPLOAD_ERR_OK) {
                $fileErrors[] = "{$fieldName}: upload error code {$errCode}";
                continue;
            }
            $tmpPath = $tmps[$idx] ?? '';
            $fSize   = (int)($sizes[$idx] ?? 0);
            if (!$tmpPath || !is_readable($tmpPath) || $fSize <= 0 || $fSize > 20 * 1024 * 1024) {
                $fileErrors[] = "{$fieldName}: unreadable or invalid size ({$fSize})";
                continue;
            }
            $baseName = basename((string)$origName);
            $ext = strtolower(pathinfo($baseName, PATHINFO_EXTENSION));
            if ($ext === '' || !in_array($ext, $allowedExts, true)) {
                $fileErrors[] = "{$fieldName}: disallowed extension ({$ext})";
                continue;
            }
            $safeName = preg_replace('/[^A-Za-z0-9._-]/', '_', $baseName) ?: ("document.{$ext}");
            $rawBytes = @file_get_contents($tmpPath);
            if ($rawBytes === false || $rawBytes === '') {
                $fileErrors[] = "{$fieldName}: failed reading tmp file";
                continue;
            }
            $attachments[] = [
                'field' => (string)$fieldName,
                'name'  => $safeName,
                'mime'  => $mimeByExt[$ext] ?? 'application/octet-stream',
                'size'  => $fSize,
                'data'  => $rawBytes,
            ];
        }
    }
}

// Block empty / bot submissions so blank lead emails are never triggered
$hasFormValue = false;
$leadKeys = ['email', 'phone', 'mobile', 'name', 'full_name', 'first_name', 'website', 'website_url', 'message'];
if (is_array($data)) {
    foreach ($leadKeys as $lk) {
        if (!empty($data[$lk]) && trim((string)$data[$lk]) !== '') {
            $hasFormValue = true;
            break;
        }
    }
}
if (!$hasFormValue) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'Empty submission ignored.'
    ]);
    exit;
}

$action = isset($_GET['action']) ? trim($_GET['action']) : (isset($data['action']) ? trim($data['action']) : 'lead');
if (strcasecmp($action, 'profile-download') === 0) {
    $pName  = trim((string)($data['name'] ?? ''));
    $pPhone = trim((string)($data['phone'] ?? ($data['mobile'] ?? '')));
    $pEmail = trim((string)($data['email'] ?? ''));
    if ($pName === '' || $pPhone === '' || !filter_var($pEmail, FILTER_VALIDATE_EMAIL)) {
        http_response_code(422);
        echo json_encode([
            'success' => false,
            'message' => 'Please provide your name, mobile number, and a valid email address.'
        ]);
        exit;
    }
}
$actionTitle = ucwords(str_replace(['-', '_', '/'], ' ', $action));

$recipients = [
    'mail@sociapa.com',
    'dheeraj@sociapa.com',
    'webdev@sociapa.com'
];
if (strcasecmp($action, 'career') === 0 && !in_array('hello@sociapa.com', $recipients, true)) {
    $recipients[] = 'hello@sociapa.com';
}

// Clean client info
$senderName = !empty($data['name']) ? trim($data['name']) : (!empty($data['full_name']) ? trim($data['full_name']) : (!empty($data['first_name']) ? trim($data['first_name'] . ' ' . ($data['last_name'] ?? '')) : 'Valued Client'));
$senderEmail = !empty($data['email']) && filter_var($data['email'], FILTER_VALIDATE_EMAIL) ? trim($data['email']) : 'noreply@sociapa.com';
$senderPhone = !empty($data['phone']) ? trim($data['phone']) : (!empty($data['mobile']) ? trim($data['mobile']) : 'Not provided');
$targetWebsite = !empty($data['website']) ? trim($data['website']) : (!empty($data['website_url']) ? trim($data['website_url']) : '');
$messageText = !empty($data['message']) ? trim($data['message']) : '';

$subject = "✦ New {$actionTitle} from {$senderName}" . ($targetWebsite ? " ({$targetWebsite})" : "");

// Build HTML email
$date = date('d M Y, h:i A') . ' IST';
$rowsHtml = '';
foreach ($data as $k => $v) {
    if (strpos($k, '_') === 0) continue; // skip internal metadata like _cc, _template
    if (strcasecmp($action, 'profile-download') === 0 && in_array(strtolower((string)$k), ['pdf_file', 'source'], true)) continue;
    if (is_array($v)) $v = implode(', ', $v);
    $label = ucwords(str_replace(['_', '-'], ' ', $k));
    $valStr = trim((string)$v);
    if ($valStr === '' && strcasecmp((string)$k, 'message') === 0) {
        $valStr = 'Not provided';
    }
    $cleanVal = htmlspecialchars($valStr, ENT_QUOTES, 'UTF-8');
    $rowsHtml .= "
    <tr style='border-bottom:1px solid #f1f5f9;'>
        <td style='padding:12px 16px;font-size:12px;color:#64748b;font-weight:700;text-transform:uppercase;width:35%;'>{$label}</td>
        <td style='padding:12px 16px;font-size:14px;color:#0f172a;font-weight:600;'>{$cleanVal}</td>
    </tr>";
}
foreach ($attachments as $att) {
    $attLabel = htmlspecialchars(ucwords(str_replace(['_', '-'], ' ', $att['field'])) . ' File', ENT_QUOTES, 'UTF-8');
    $sizeKb = max(1, (int)round($att['size'] / 1024));
    $attVal = htmlspecialchars($att['name'] . " ({$sizeKb} KB — attached)", ENT_QUOTES, 'UTF-8');
    $rowsHtml .= "
    <tr style='border-bottom:1px solid #f1f5f9;'>
        <td style='padding:12px 16px;font-size:12px;color:#64748b;font-weight:700;text-transform:uppercase;width:35%;'>{$attLabel}</td>
        <td style='padding:12px 16px;font-size:14px;color:#D20C0C;font-weight:700;'>📎 {$attVal}</td>
    </tr>";
}

$htmlBody = "
<!DOCTYPE html>
<html>
<head><meta charset='UTF-8'></head>
<body style='font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;background-color:#f8fafc;margin:0;padding:24px;'>
  <div style='max-width:600px;margin:0 auto;background:#ffffff;border-radius:16px;border:1px solid #e2e8f0;overflow:hidden;box-shadow:0 10px 30px rgba(0,0,0,0.06);'>
    <div style='background:linear-gradient(135deg,#D20C0C 0%,#990808 100%);color:#ffffff;padding:26px 30px;'>
      <div style='font-size:11px;letter-spacing:1.5px;text-transform:uppercase;opacity:0.85;margin-bottom:6px;'>SOCIAPA WEBSITE LEAD</div>
      <h2 style='margin:0;font-size:22px;font-weight:800;letter-spacing:-0.5px;'>✦ {$actionTitle} Received</h2>
    </div>
    <div style='padding:24px 30px;'>
      <table style='width:100%;border-collapse:collapse;'>
        {$rowsHtml}
      </table>
    </div>
    <div style='background:#f1f5f9;padding:16px 30px;text-align:center;font-size:12px;color:#64748b;border-top:1px solid #e2e8f0;'>
      Lead registered at {$date} • IP: " . (isset($_SERVER['REMOTE_ADDR']) ? $_SERVER['REMOTE_ADDR'] : '127.0.0.1') . "
    </div>
  </div>
</body>
</html>";

/**
 * Load key=value settings from untracked .env files once.
 */
function loadSociapaEnvVars(): array {
    static $cached = null;
    if ($cached !== null) {
        return $cached;
    }
    $env = [];
    $candidates = [
        __DIR__ . '/.env',
        dirname(__DIR__) . '/.env',
        dirname(__DIR__, 2) . '/.env',
        __DIR__ . '/admin/.env',
        dirname(__DIR__) . '/admin/.env',
    ];
    foreach ($candidates as $file) {
        if (!is_readable($file)) continue;
        $lines = @file($file, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
        if (!$lines) continue;
        foreach ($lines as $line) {
            $trimmed = trim($line);
            if ($trimmed === '' || $trimmed[0] === '#' || strpos($trimmed, '=') === false) continue;
            [$k, $v] = explode('=', $trimmed, 2);
            $k = trim($k);
            $v = trim($v, " \t\n\r\0\x0B\"'");
            if ($k !== '' && !isset($env[$k])) {
                $env[$k] = $v;
            }
        }
    }
    $cached = $env;
    return $cached;
}

function getSociapaEnvValue(string $primary, string $fallback = '', string $default = ''): string {
    $env = loadSociapaEnvVars();
    $val = getenv($primary);
    if ($val !== false && $val !== '') return (string)$val;
    if (!empty($env[$primary])) return $env[$primary];
    if ($fallback !== '') {
        $fVal = getenv($fallback);
        if ($fVal !== false && $fVal !== '') return (string)$fVal;
        if (!empty($env[$fallback])) return $env[$fallback];
    }
    return $default;
}

/**
 * Load SMTP credentials from environment or untracked .env file.
 */
function loadSociapaSmtpConfig(): array {
    return [
        'host' => getSociapaEnvValue('SMTP_HOST', 'MAIL_HOST', 'smtp.gmail.com'),
        'port' => (int)getSociapaEnvValue('SMTP_PORT', 'MAIL_PORT', '465'),
        'user' => getSociapaEnvValue('SMTP_USER', 'MAIL_USERNAME', 'webdev@sociapa.com'),
        'pass' => getSociapaEnvValue('SMTP_PASS', 'MAIL_PASSWORD', ''),
    ];
}

/**
 * Create a PDO connection to MySQL using environment config (local vs live auto-detected).
 */
function getSociapaPdo(): ?PDO {
    static $pdo = null;
    static $attempted = false;
    if ($attempted) {
        return $pdo;
    }
    $attempted = true;

    if (!class_exists('PDO')) {
        return null;
    }

    $env = loadSociapaEnvVars();
    $httpHost = strtolower((string)($_SERVER['HTTP_HOST'] ?? $_SERVER['SERVER_NAME'] ?? ''));
    $isLocal = PHP_OS_FAMILY === 'Windows'
        || $httpHost === 'localhost'
        || strpos($httpHost, 'localhost:') === 0
        || strpos($httpHost, '127.0.0.1') === 0;

    $pick = function (array $keys, string $default = '') use ($env): string {
        foreach ($keys as $k) {
            $g = getenv($k);
            if ($g !== false && $g !== '') {
                return (string)$g;
            }
            if (array_key_exists($k, $env) && $env[$k] !== '') {
                return (string)$env[$k];
            }
        }
        foreach ($keys as $k) {
            if (array_key_exists($k, $env)) {
                return (string)$env[$k];
            }
        }
        return $default;
    };

    if ($isLocal) {
        $host = $pick(['DB_LOCAL_HOST', 'DB_HOST'], '127.0.0.1');
        $port = $pick(['DB_LOCAL_PORT', 'DB_PORT'], '3306');
        $db   = $pick(['DB_LOCAL_DATABASE', 'DB_DATABASE'], 'sociapa_admin');
        $user = $pick(['DB_LOCAL_USERNAME', 'DB_USERNAME'], 'root');
        $pass = $pick(['DB_LOCAL_PASSWORD', 'DB_PASSWORD'], '');
    } else {
        $host = $pick(['DB_LIVE_HOST', 'DB_HOST'], '127.0.0.1');
        $port = $pick(['DB_LIVE_PORT', 'DB_PORT'], '3306');
        $db   = $pick(['DB_LIVE_DATABASE', 'DB_DATABASE'], 'sociapareact');
        $user = $pick(['DB_LIVE_USERNAME', 'DB_USERNAME'], 'sociapareact');
        $pass = $pick(['DB_LIVE_PASSWORD', 'DB_PASSWORD'], '');
    }

    try {
        $dsn = "mysql:host={$host};port={$port};dbname={$db};charset=utf8mb4";
        $pdo = new PDO($dsn, $user, $pass, [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_TIMEOUT => 5,
        ]);
        return $pdo;
    } catch (\Throwable $e) {
        $pdo = null;
        return null;
    }
}

/**
 * Store an uploaded attachment file on disk (e.g. career resumes) and return relative path.
 */
function persistLeadAttachment(array $attachments, string $subFolder = 'resumes'): ?string {
    if (empty($attachments)) {
        return null;
    }
    $att = $attachments[0];
    $raw = $att['data'] ?? '';
    if ($raw === '') {
        return null;
    }
    $subFolder = trim($subFolder, '/\\');
    $candidates = [
        __DIR__ . '/admin/storage/app/public/' . $subFolder,
        dirname(__DIR__) . '/admin/storage/app/public/' . $subFolder,
        __DIR__ . '/uploads/' . $subFolder,
    ];
    foreach ($candidates as $dir) {
        if (!is_dir($dir)) {
            @mkdir($dir, 0755, true);
        }
        if (is_dir($dir) && is_writable($dir)) {
            $safeName = preg_replace('/[^A-Za-z0-9._-]/', '_', (string)($att['name'] ?? 'file.pdf'));
            $fileName = date('Ymd_His') . '_' . bin2hex(random_bytes(4)) . '_' . $safeName;
            $dest = rtrim($dir, '/\\') . '/' . $fileName;
            if (@file_put_contents($dest, $raw) !== false) {
                return $subFolder . '/' . $fileName;
            }
        }
    }
    return null;
}

/**
 * Save profile download lead directly to MySQL database via PDO.
 */
function saveProfileDownloadLead(PDO $pdo, array $data, string $senderName, string $senderPhone, string $senderEmail, string $messageText): bool {
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS `profile_downloads` (
            `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
            `name` VARCHAR(255) NOT NULL,
            `phone` VARCHAR(50) NOT NULL,
            `email` VARCHAR(255) NOT NULL,
            `message` TEXT NULL,
            `pdf_file` VARCHAR(255) NULL,
            `source` VARCHAR(255) NULL,
            `ip_address` VARCHAR(45) NULL,
            `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    ");
    $stmt = $pdo->prepare("
        INSERT INTO `profile_downloads` (`name`, `phone`, `email`, `message`, `pdf_file`, `source`, `ip_address`)
        VALUES (:name, :phone, :email, :message, :pdf_file, :source, :ip_address)
    ");
    $stmt->execute([
        ':name'       => mb_substr($senderName, 0, 255),
        ':phone'      => mb_substr($senderPhone, 0, 50),
        ':email'      => mb_substr($senderEmail, 0, 255),
        ':message'    => $messageText !== '' ? $messageText : null,
        ':pdf_file'   => mb_substr((string)($data['pdf_file'] ?? 'Sociapa-Profile-2026.pdf'), 0, 255),
        ':source'     => mb_substr((string)($data['source'] ?? '/sociapa-profile'), 0, 255),
        ':ip_address' => isset($_SERVER['REMOTE_ADDR']) ? mb_substr((string)$_SERVER['REMOTE_ADDR'], 0, 45) : '127.0.0.1',
    ]);
    return true;
}

/**
 * Save ANY website form lead into its corresponding Admin MySQL table.
 */
function saveLeadToDatabase(string $action, array $data, string $senderName, string $senderPhone, string $senderEmail, string $targetWebsite, string $messageText, array $attachments): array {
    $pdo = getSociapaPdo();
    if (!$pdo) {
        return ['saved' => false, 'table' => null];
    }

    $normalized = strtolower(trim($action, '/ '));
    $ip = isset($_SERVER['REMOTE_ADDR']) ? mb_substr((string)$_SERVER['REMOTE_ADDR'], 0, 45) : '127.0.0.1';

    try {
        if (in_array($normalized, ['contact', 'contacts', 'enquiry', 'inquiry'], true)) {
            $pdo->exec("
                CREATE TABLE IF NOT EXISTS `contacts` (
                    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
                    `first_name` VARCHAR(255) NOT NULL,
                    `last_name` VARCHAR(255) NOT NULL,
                    `email` VARCHAR(255) NOT NULL,
                    `phone` VARCHAR(255) NULL,
                    `message` TEXT NOT NULL,
                    `status` ENUM('new','read','replied') NOT NULL DEFAULT 'new',
                    `created_at` TIMESTAMP NULL DEFAULT NULL,
                    `updated_at` TIMESTAMP NULL DEFAULT NULL
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
            ");
            $firstName = trim((string)($data['first_name'] ?? ''));
            $lastName  = trim((string)($data['last_name'] ?? ''));
            if ($firstName === '') {
                $parts = preg_split('/\s+/', trim($senderName), 2);
                $firstName = $parts[0] ?: 'Client';
                $lastName  = $lastName !== '' ? $lastName : ($parts[1] ?? '-');
            }
            if ($lastName === '') {
                $lastName = '-';
            }
            $msg = $messageText !== '' ? $messageText : '(No message provided)';
            $stmt = $pdo->prepare("
                INSERT INTO `contacts` (`first_name`, `last_name`, `email`, `phone`, `message`, `status`, `created_at`, `updated_at`)
                VALUES (:first_name, :last_name, :email, :phone, :message, 'new', NOW(), NOW())
            ");
            $stmt->execute([
                ':first_name' => mb_substr($firstName, 0, 255),
                ':last_name'  => mb_substr($lastName, 0, 255),
                ':email'      => mb_substr($senderEmail, 0, 255),
                ':phone'      => $senderPhone !== 'Not provided' ? mb_substr($senderPhone, 0, 255) : null,
                ':message'    => $msg,
            ]);
            return ['saved' => true, 'table' => 'contacts'];
        }

        if ($normalized === 'career' || $normalized === 'careers') {
            $pdo->exec("
                CREATE TABLE IF NOT EXISTS `career_applications` (
                    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
                    `full_name` VARCHAR(255) NOT NULL,
                    `email` VARCHAR(255) NOT NULL,
                    `phone` VARCHAR(255) NOT NULL,
                    `experience` VARCHAR(255) NOT NULL,
                    `portfolio_url` VARCHAR(255) NULL,
                    `position` VARCHAR(255) NOT NULL,
                    `resume_path` VARCHAR(255) NULL,
                    `status` ENUM('new','reviewed','shortlisted','rejected') NOT NULL DEFAULT 'new',
                    `created_at` TIMESTAMP NULL DEFAULT NULL,
                    `updated_at` TIMESTAMP NULL DEFAULT NULL
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
            ");
            $fullName  = trim((string)($data['full_name'] ?? $data['name'] ?? $senderName));
            $exp       = trim((string)($data['experience'] ?? 'Not specified'));
            $portfolio = trim((string)($data['portfolio_url'] ?? $data['portfolio'] ?? ''));
            $position  = trim((string)($data['position'] ?? 'General Application'));
            $resumePath = persistLeadAttachment($attachments, 'resumes');
            $stmt = $pdo->prepare("
                INSERT INTO `career_applications` (`full_name`, `email`, `phone`, `experience`, `portfolio_url`, `position`, `resume_path`, `status`, `created_at`, `updated_at`)
                VALUES (:full_name, :email, :phone, :experience, :portfolio_url, :position, :resume_path, 'new', NOW(), NOW())
            ");
            $stmt->execute([
                ':full_name'     => mb_substr($fullName !== '' ? $fullName : $senderName, 0, 255),
                ':email'         => mb_substr($senderEmail, 0, 255),
                ':phone'         => mb_substr($senderPhone, 0, 255),
                ':experience'    => mb_substr($exp !== '' ? $exp : 'Not specified', 0, 255),
                ':portfolio_url' => $portfolio !== '' ? mb_substr($portfolio, 0, 255) : null,
                ':position'      => mb_substr($position !== '' ? $position : 'General Application', 0, 255),
                ':resume_path'   => $resumePath !== null ? mb_substr($resumePath, 0, 255) : null,
            ]);
            return ['saved' => true, 'table' => 'career_applications'];
        }

        if ($normalized === 'audit') {
            $pdo->exec("
                CREATE TABLE IF NOT EXISTS `audit_requests` (
                    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
                    `full_name` VARCHAR(255) NOT NULL,
                    `email` VARCHAR(255) NOT NULL,
                    `website_url` VARCHAR(255) NOT NULL,
                    `phone` VARCHAR(255) NULL,
                    `goals` VARCHAR(255) NOT NULL,
                    `status` ENUM('pending','in_progress','completed') NOT NULL DEFAULT 'pending',
                    `created_at` TIMESTAMP NULL DEFAULT NULL,
                    `updated_at` TIMESTAMP NULL DEFAULT NULL
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
            ");
            $fullName = trim((string)($data['full_name'] ?? $data['name'] ?? $senderName));
            $goals    = trim((string)($data['goals'] ?? $data['audit'] ?? 'General Audit'));
            $stmt = $pdo->prepare("
                INSERT INTO `audit_requests` (`full_name`, `email`, `website_url`, `phone`, `goals`, `status`, `created_at`, `updated_at`)
                VALUES (:full_name, :email, :website_url, :phone, :goals, 'pending', NOW(), NOW())
            ");
            $stmt->execute([
                ':full_name'   => mb_substr($fullName !== '' ? $fullName : $senderName, 0, 255),
                ':email'       => mb_substr($senderEmail, 0, 255),
                ':website_url' => mb_substr($targetWebsite !== '' ? $targetWebsite : 'Not provided', 0, 255),
                ':phone'       => $senderPhone !== 'Not provided' ? mb_substr($senderPhone, 0, 255) : null,
                ':goals'       => mb_substr($goals !== '' ? $goals : 'General Audit', 0, 255),
            ]);
            return ['saved' => true, 'table' => 'audit_requests'];
        }

        if ($normalized === 'influencer' || $normalized === 'influencers') {
            $pdo->exec("
                CREATE TABLE IF NOT EXISTS `influencer_registrations` (
                    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
                    `full_name` VARCHAR(255) NOT NULL,
                    `email` VARCHAR(255) NOT NULL,
                    `phone` VARCHAR(255) NOT NULL,
                    `instagram_handle` VARCHAR(255) NULL,
                    `category` VARCHAR(255) NULL,
                    `message` TEXT NULL,
                    `created_at` TIMESTAMP NULL DEFAULT NULL,
                    `updated_at` TIMESTAMP NULL DEFAULT NULL
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
            ");
            $fullName  = trim((string)($data['full_name'] ?? $data['name'] ?? $senderName));
            $instagram = trim((string)($data['instagram_handle'] ?? $data['instagram'] ?? ''));
            $category  = trim((string)($data['category'] ?? ''));
            $stmt = $pdo->prepare("
                INSERT INTO `influencer_registrations` (`full_name`, `email`, `phone`, `instagram_handle`, `category`, `message`, `created_at`, `updated_at`)
                VALUES (:full_name, :email, :phone, :instagram_handle, :category, :message, NOW(), NOW())
            ");
            $stmt->execute([
                ':full_name'        => mb_substr($fullName !== '' ? $fullName : $senderName, 0, 255),
                ':email'            => mb_substr($senderEmail, 0, 255),
                ':phone'            => mb_substr($senderPhone, 0, 255),
                ':instagram_handle' => $instagram !== '' ? mb_substr($instagram, 0, 255) : null,
                ':category'         => $category !== '' ? mb_substr($category, 0, 255) : null,
                ':message'          => $messageText !== '' ? $messageText : null,
            ]);
            return ['saved' => true, 'table' => 'influencer_registrations'];
        }

        if ($normalized === 'newsletter') {
            $pdo->exec("
                CREATE TABLE IF NOT EXISTS `newsletter_subscribers` (
                    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
                    `email` VARCHAR(255) NOT NULL UNIQUE,
                    `is_active` TINYINT(1) NOT NULL DEFAULT 1,
                    `subscribed_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                    `created_at` TIMESTAMP NULL DEFAULT NULL,
                    `updated_at` TIMESTAMP NULL DEFAULT NULL
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
            ");
            $rawEmail = trim((string)($data['email'] ?? ''));
            if ($rawEmail === '' || !filter_var($rawEmail, FILTER_VALIDATE_EMAIL)) {
                return ['saved' => false, 'table' => 'newsletter_subscribers'];
            }
            $stmt = $pdo->prepare("
                INSERT INTO `newsletter_subscribers` (`email`, `is_active`, `subscribed_at`, `created_at`, `updated_at`)
                VALUES (:email, 1, NOW(), NOW(), NOW())
                ON DUPLICATE KEY UPDATE `is_active` = 1, `updated_at` = NOW()
            ");
            $stmt->execute([':email' => mb_substr($rawEmail, 0, 255)]);
            return ['saved' => true, 'table' => 'newsletter_subscribers'];
        }

        if ($normalized === 'case-studies' || $normalized === 'case-study-lead') {
            $pdo->exec("
                CREATE TABLE IF NOT EXISTS `case_studies` (
                    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
                    `name` VARCHAR(255) NOT NULL,
                    `phone` VARCHAR(50) NOT NULL,
                    `email` VARCHAR(255) NOT NULL,
                    `address` TEXT NOT NULL,
                    `case_study_title` VARCHAR(255) NULL,
                    `case_study_file` VARCHAR(255) NULL,
                    `ip_address` VARCHAR(45) NULL,
                    `status` ENUM('new','contacted','closed') NOT NULL DEFAULT 'new',
                    `created_at` TIMESTAMP NULL DEFAULT NULL,
                    `updated_at` TIMESTAMP NULL DEFAULT NULL
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
            ");
            $address = trim((string)($data['address'] ?? ''));
            $csTitle = trim((string)($data['case_study_title'] ?? ''));
            $csFile  = trim((string)($data['case_study_file'] ?? ''));
            $stmt = $pdo->prepare("
                INSERT INTO `case_studies` (`name`, `phone`, `email`, `address`, `case_study_title`, `case_study_file`, `ip_address`, `status`, `created_at`, `updated_at`)
                VALUES (:name, :phone, :email, :address, :case_study_title, :case_study_file, :ip_address, 'new', NOW(), NOW())
            ");
            $stmt->execute([
                ':name'             => mb_substr($senderName, 0, 255),
                ':phone'            => mb_substr($senderPhone, 0, 50),
                ':email'            => mb_substr($senderEmail, 0, 255),
                ':address'          => $address,
                ':case_study_title' => $csTitle !== '' ? mb_substr($csTitle, 0, 255) : null,
                ':case_study_file'  => $csFile !== '' ? mb_substr($csFile, 0, 255) : null,
                ':ip_address'       => $ip,
            ]);
            return ['saved' => true, 'table' => 'case_studies'];
        }

        if ($normalized === 'profile-download') {
            saveProfileDownloadLead($pdo, $data, $senderName, $senderPhone, $senderEmail, $messageText);
            return ['saved' => true, 'table' => 'profile_downloads'];
        }

        // Fallback for any other/future form action so no lead is ever dropped
        $pdo->exec("
            CREATE TABLE IF NOT EXISTS `general_leads` (
                `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
                `action` VARCHAR(100) NOT NULL,
                `name` VARCHAR(255) NOT NULL,
                `email` VARCHAR(255) NOT NULL,
                `phone` VARCHAR(50) NULL,
                `message` TEXT NULL,
                `payload_json` LONGTEXT NULL,
                `ip_address` VARCHAR(45) NULL,
                `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
        ");
        $stmt = $pdo->prepare("
            INSERT INTO `general_leads` (`action`, `name`, `email`, `phone`, `message`, `payload_json`, `ip_address`)
            VALUES (:action, :name, :email, :phone, :message, :payload_json, :ip_address)
        ");
        $stmt->execute([
            ':action'       => mb_substr($normalized !== '' ? $normalized : 'lead', 0, 100),
            ':name'         => mb_substr($senderName, 0, 255),
            ':email'        => mb_substr($senderEmail, 0, 255),
            ':phone'        => $senderPhone !== 'Not provided' ? mb_substr($senderPhone, 0, 50) : null,
            ':message'      => $messageText !== '' ? $messageText : null,
            ':payload_json' => json_encode($data, JSON_UNESCAPED_UNICODE),
            ':ip_address'   => $ip,
        ]);
        return ['saved' => true, 'table' => 'general_leads'];
    } catch (\Throwable $e) {
        return ['saved' => false, 'table' => null];
    }
}

/**
 * Direct SSL SMTP socket sender (Gmail SMTP) with MIME attachment support
 */
function sendDirectSmtp(array $recipients, string $subject, string $htmlContent, string $replyEmail = '', string $replyName = '', array $attachments = []): bool {
    $cfg  = loadSociapaSmtpConfig();
    $host = $cfg['host'];
    $port = $cfg['port'] ?: 465;
    $user = $cfg['user'];
    $pass = $cfg['pass'];

    if (empty($user) || empty($pass)) {
        return false;
    }

    $context = stream_context_create([
        'ssl' => [
            'verify_peer' => false,
            'verify_peer_name' => false,
            'allow_self_signed' => true
        ]
    ]);

    $socket = @stream_socket_client("ssl://{$host}:{$port}", $errno, $errstr, 20, STREAM_CLIENT_CONNECT, $context);
    if (!$socket) {
        return false;
    }

    fgets($socket, 512);
    fputs($socket, "EHLO localhost\r\n");
    while ($line = fgets($socket, 512)) {
        if (substr($line, 3, 1) === ' ') break;
    }

    fputs($socket, "AUTH LOGIN\r\n");
    fgets($socket, 512);

    fputs($socket, base64_encode($user) . "\r\n");
    fgets($socket, 512);

    fputs($socket, base64_encode($pass) . "\r\n");
    $authCode = fgets($socket, 512);
    if (substr($authCode, 0, 3) !== '235') {
        fclose($socket);
        return false;
    }

    fputs($socket, "MAIL FROM: <{$user}>\r\n");
    fgets($socket, 512);

    foreach ($recipients as $recipient) {
        fputs($socket, "RCPT TO: <{$recipient}>\r\n");
        fgets($socket, 512);
    }

    fputs($socket, "DATA\r\n");
    fgets($socket, 512);

    $cleanSubject = str_replace(["\r", "\n"], ' ', $subject);
    $toHeader = implode(', ', array_map(function($r) { return "<{$r}>"; }, $recipients));
    $headers  = "MIME-Version: 1.0\r\n";
    $headers .= "From: Sociapa Leads <{$user}>\r\n";
    $headers .= "To: {$toHeader}\r\n";
    if (!empty($replyEmail) && filter_var($replyEmail, FILTER_VALIDATE_EMAIL)) {
        $rName = str_replace(["\r", "\n"], ' ', !empty($replyName) ? $replyName : $replyEmail);
        $headers .= "Reply-To: {$rName} <{$replyEmail}>\r\n";
    }
    $headers .= "Subject: {$cleanSubject}\r\n";
    $headers .= "Date: " . date('r') . "\r\n";
    $headers .= "X-Mailer: Sociapa Universal Engine\r\n";

    if (!empty($attachments)) {
        $boundary = '=_SociapaMix_' . md5(uniqid((string)mt_rand(), true));
        $headers .= "Content-Type: multipart/mixed; boundary=\"{$boundary}\"\r\n";

        $bodyPayload  = "--{$boundary}\r\n";
        $bodyPayload .= "Content-Type: text/html; charset=utf-8\r\n";
        $bodyPayload .= "Content-Transfer-Encoding: base64\r\n\r\n";
        $bodyPayload .= chunk_split(base64_encode($htmlContent), 76, "\r\n");

        foreach ($attachments as $att) {
            $safeName = str_replace(['"', "\r", "\n"], '_', $att['name']);
            $mime     = $att['mime'] ?: 'application/octet-stream';
            $bodyPayload .= "\r\n--{$boundary}\r\n";
            $bodyPayload .= "Content-Type: {$mime}; name=\"{$safeName}\"\r\n";
            $bodyPayload .= "Content-Disposition: attachment; filename=\"{$safeName}\"\r\n";
            $bodyPayload .= "Content-Transfer-Encoding: base64\r\n\r\n";
            $bodyPayload .= chunk_split(base64_encode($att['data']), 76, "\r\n");
        }
        $bodyPayload .= "--{$boundary}--\r\n";
    } else {
        $headers .= "Content-Type: text/html; charset=utf-8\r\n";
        $bodyPayload = $htmlContent . "\r\n";
    }

    // SMTP dot-stuffing for lines starting with '.'
    $fullMessage = preg_replace('/^\./m', '..', "{$headers}\r\n{$bodyPayload}");
    fputs($socket, "{$fullMessage}\r\n.\r\n");
    $dataRes = fgets($socket, 512);

    fputs($socket, "QUIT\r\n");
    fclose($socket);

    return (substr($dataRes, 0, 3) === '250');
}

// 0. Save ANY website form lead directly to MySQL database
$dbResult = saveLeadToDatabase($action, $data, $senderName, $senderPhone, $senderEmail, $targetWebsite, $messageText, $attachments);
$dbSaved  = (bool)($dbResult['saved'] ?? false);
$dbTable  = $dbResult['table'] ?? null;

// 1. Deliver via Direct Gmail SMTP Socket (with attachments if uploaded)
$mailSent = sendDirectSmtp($recipients, $subject, $htmlBody, $senderEmail, $senderName, $attachments);

// 2. Fallback: Also try standard mail() if socket failed
if (!$mailSent) {
    if (!empty($attachments)) {
        $fbBoundary = '=_SociapaFb_' . md5(uniqid((string)mt_rand(), true));
        $flatHeaders = "MIME-Version: 1.0\r\nContent-Type: multipart/mixed; boundary=\"{$fbBoundary}\"\r\nFrom: Sociapa Leads <webdev@sociapa.com>\r\n";
        $fbBody  = "--{$fbBoundary}\r\nContent-Type: text/html; charset=utf-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($htmlBody));
        foreach ($attachments as $att) {
            $safeName = str_replace(['"', "\r", "\n"], '_', $att['name']);
            $fbBody .= "\r\n--{$fbBoundary}\r\nContent-Type: {$att['mime']}; name=\"{$safeName}\"\r\nContent-Disposition: attachment; filename=\"{$safeName}\"\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($att['data']));
        }
        $fbBody .= "--{$fbBoundary}--\r\n";
        @mail(implode(', ', $recipients), $subject, $fbBody, $flatHeaders);
    } else {
        $flatHeaders = "MIME-Version: 1.0\r\nContent-Type: text/html; charset=utf-8\r\nFrom: Sociapa Leads <webdev@sociapa.com>\r\n";
        @mail(implode(', ', $recipients), $subject, $htmlBody, $flatHeaders);
    }
}

// 3. Always log safely to leads_backup.json
try {
    $logFile = __DIR__ . '/leads_backup.json';
    $attMeta = array_map(function($a) {
        return ['field' => $a['field'], 'name' => $a['name'], 'size' => $a['size']];
    }, $attachments);
    $entry = [
        'timestamp'   => date('c'),
        'action'      => $action,
        'db_saved'    => $dbSaved,
        'db_table'    => $dbTable,
        'smtp_sent'   => $mailSent,
        'attachments' => $attMeta,
        'file_errors' => $fileErrors,
        'data'        => $data
    ];
    @file_put_contents($logFile, json_encode($entry, JSON_PRETTY_PRINT) . PHP_EOL, FILE_APPEND);
} catch (Exception $e) {}

echo json_encode([
    'success'     => true,
    'smtp_sent'   => $mailSent,
    'db_saved'    => $dbSaved,
    'db_table'    => $dbTable,
    'attachments' => count($attachments),
    'message'     => 'Thank you! Your submission has been received successfully.'
]);
exit;
