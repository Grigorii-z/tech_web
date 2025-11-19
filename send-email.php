<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

// Получаем данные из POST запроса
$input = json_decode(file_get_contents('php://input'), true);

if (!$input) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Invalid JSON data']);
    exit;
}

// Извлекаем данные
$vacancy = $input['vacancy'] ?? '';
$lastname = $input['lastname'] ?? '';
$firstname = $input['firstname'] ?? '';
$phone = $input['phone'] ?? '';
$email = $input['email'] ?? '';
$message = $input['message'] ?? '';

// Проверяем обязательные поля
if (empty($lastname) || empty($firstname) || empty($phone)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Missing required fields']);
    exit;
}

// Настройки email
$to = 'gribzorin@gmail.com';
$subject = 'Отклик на вакансию: ' . $vacancy;

// Формируем тело письма
$body = "Новая заявка на вакансию:\n\n";
$body .= "Вакансия: " . $vacancy . "\n";
$body .= "Фамилия: " . $lastname . "\n";
$body .= "Имя: " . $firstname . "\n";
$body .= "Телефон: " . $phone . "\n";
$body .= "Email: " . ($email ? $email : 'не указан') . "\n";
if ($message) {
    $body .= "Сообщение: " . $message . "\n";
}
$body .= "\nДата: " . date('d.m.Y H:i:s');

// Заголовки письма
$headers = [
    'From: noreply@company.com',
    'Reply-To: ' . ($email ? $email : 'noreply@company.com'),
    'Content-Type: text/plain; charset=UTF-8',
    'X-Mailer: PHP/' . phpversion()
];

// Отправляем письмо
$success = mail($to, $subject, $body, implode("\r\n", $headers));

if ($success) {
    echo json_encode(['success' => true, 'message' => 'Email sent successfully']);
} else {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Failed to send email']);
}
?>

