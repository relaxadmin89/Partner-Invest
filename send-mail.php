<?php
// Email configuration
$to = 'InvestPartner23@mail.ru';
$subject = 'Новая заявка с сайта ИнвестПартнёр';

// Get form data
$name = $_POST['name'] ?? '';
$phone = $_POST['phone'] ?? '';
$email = $_POST['email'] ?? '';
$social = $_POST['social'] ?? '';
$type = $_POST['type'] ?? '';
$amount = $_POST['amount'] ?? '';
$capitalAmount = $_POST['capitalAmount'] ?? '';
$project = $_POST['project'] ?? '';

// Get uploaded file info
$fileName = '';
if (isset($_FILES['file']) && $_FILES['file']['error'] === UPLOAD_ERR_OK) {
    $fileName = $_FILES['file']['name'];
}

// Format financing type
$typeLabels = [
    'startup' => 'Инвестиции в стартап',
    'rbf' => 'Бизнес-заём под выручку',
    'buyout' => 'Выкуп доли',
    'contract' => 'Финансирование под контракт',
    'invest4x' => 'Инвестиция x4 (400% доход)',
    'other' => 'Другое'
];
$typeLabel = $typeLabels[$type] ?? $type;

// Format amount
$amountLabels = [
    '500k-1m' => '500 тыс - 1 млн ₽',
    '1m-5m' => '1 - 5 млн ₽',
    '5m-10m' => '5 - 10 млн ₽',
    '10m-20m' => '10 - 20 млн ₽',
    '20m+' => 'Более 20 млн ₽',
    'invest-100k-500k' => '100 - 500 тыс ₽ (инвестиция x4)',
    'invest-500k-1m' => '500 тыс - 1 млн ₽ (инвестиция x4)',
    'invest-1m-5m' => '1 - 5 млн ₽ (инвестиция x4)',
    'invest-5m-10m' => '5 - 10 млн ₽ (инвестиция x4)',
    'invest-10m-30m' => '10 - 30 млн ₽ (инвестиция x4)'
];
$amountLabel = $amountLabels[$amount] ?? $amount;

// Build email message
$message = "
<html>
<head>
    <title>Новая заявка с сайта</title>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #2563eb, #1d4ed8); color: white; padding: 20px; border-radius: 10px 10px 0 0; }
        .content { background: #f9fafb; padding: 20px; border: 1px solid #e5e7eb; }
        .field { margin-bottom: 15px; }
        .label { font-weight: bold; color: #374151; }
        .value { color: #111827; margin-top: 5px; }
        .footer { background: #1f2937; color: #9ca3af; padding: 15px; border-radius: 0 0 10px 10px; font-size: 12px; }
    </style>
</head>
<body>
    <div class='container'>
        <div class='header'>
            <h1 style='margin: 0;'>📩 Новая заявка!</h1>
            <p style='margin: 10px 0 0 0;'>С сайта ИнвестПартнёр поступила новая заявка</p>
        </div>
        <div class='content'>
            <div class='field'>
                <div class='label'>👤 Имя:</div>
                <div class='value'>" . htmlspecialchars($name) . "</div>
            </div>
            <div class='field'>
                <div class='label'>📞 Телефон:</div>
                <div class='value'>" . htmlspecialchars($phone) . "</div>
            </div>
            <div class='field'>
                <div class='label'>✉️ Email:</div>
                <div class='value'>" . htmlspecialchars($email) . "</div>
            </div>
            <div class='field'>
                <div class='label'>📱 Telegram / WhatsApp:</div>
                <div class='value'>" . htmlspecialchars($social) . "</div>
            </div>
            <div class='field'>
                <div class='label'>💼 Тип финансирования:</div>
                <div class='value'>" . htmlspecialchars($typeLabel) . "</div>
            </div>
            <div class='field'>
                <div class='label'>💰 Сумма:</div>
                <div class='value'>" . ($capitalAmount ? htmlspecialchars($capitalAmount) . ' (Начальный капитал)' : htmlspecialchars($amountLabel)) . "</div>
            </div>
            <div class='field'>
                <div class='label'>📝 Описание проекта:</div>
                <div class='value'>" . nl2br(htmlspecialchars($project)) . "</div>
            </div>
            <div class='field'>
                <div class='label'>📎 Прикреплённый файл:</div>
                <div class='value'>" . htmlspecialchars($fileName) . "</div>
            </div>
            <div class='field'>
                <div class='label'>📅 Дата заявки:</div>
                <div class='value'>" . date('d.m.Y H:i:s') . "</div>
            </div>
        </div>
        <div class='footer'>
            <p style='margin: 0;'>Это автоматическое уведомление с сайта investpartner.ru</p>
        </div>
    </div>
</body>
</html>
";

// Email headers
$headers = "MIME-Version: 1.0" . "\r\n";
$headers .= "Content-type:text/html;charset=UTF-8" . "\r\n";
$headers .= "From: no-reply@investpartner.ru" . "\r\n";
$headers .= "Reply-To: " . $email . "\r\n";

// Handle file attachment
$attachments = [];
if (isset($_FILES['file']) && $_FILES['file']['error'] === UPLOAD_ERR_OK) {
    $fileContent = file_get_contents($_FILES['file']['tmp_name']);
    $fileContent = chunk_split(base64_encode($fileContent));
    $filename = basename($_FILES['file']['name']);
    $filetype = $_FILES['file']['type'];
    
    $boundary = md5(time());
    $headers .= "Content-Type: multipart/mixed; boundary=\"$boundary\"\r\n";
    
    $body = "--$boundary\r\n";
    $body .= "Content-Type: text/html; charset=UTF-8\r\n";
    $body .= "Content-Transfer-Encoding: 7bit\r\n\r\n";
    $body .= $message . "\r\n";
    
    $body .= "--$boundary\r\n";
    $body .= "Content-Type: $filetype; name=\"$filename\"\r\n";
    $body .= "Content-Description: $filename\r\n";
    $body .= "Content-Disposition: attachment; filename=\"$filename\"; size=" . filesize($_FILES['file']['tmp_name']) . ";\r\n";
    $body .= "Content-Transfer-Encoding: base64\r\n\r\n";
    $body .= $fileContent . "\r\n";
    $body .= "--$boundary--\r\n";
    
    $message = $body;
}

// Send email
$mailSent = mail($to, $subject, $message, $headers);

// Return JSON response
header('Content-Type: application/json');
if ($mailSent) {
    echo json_encode(['success' => true, 'message' => 'Заявка успешно отправлена!']);
} else {
    echo json_encode(['success' => false, 'message' => 'Ошибка при отправке. Попробуйте позже.']);
}
