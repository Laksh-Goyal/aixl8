<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);
$email = $_POST['email'] ?? '';
$email = htmlspecialchars($email);
$email = urldecode($email);
$email = trim($email);

$promo = $_POST['promo'] ?? '';
$promo = htmlspecialchars($promo);
$promo = urldecode($promo);
$promo = trim($promo);

$name = $_POST['name'] ?? '';
$name = htmlspecialchars($name);
$name = urldecode($name);
$name = trim($name);

$ticket = $_POST['ticket'] ?? '';
$ticket = htmlspecialchars($ticket);
$ticket = urldecode($ticket);
$ticket = trim($ticket);

$price = $_POST['price'] ?? '';
$price = htmlspecialchars($price);
$price = urldecode($price);
$price = trim($price);

$subject = 'Limitless Defi';

$message = 'Name:' . ' ' .  $name . "<br>" .
    'Email:' . ' ' .  $email . "<br>" .
    'Промокод:' . ' ' .  $promo . "<br>" .
    'Финальная стоимость:' . ' ' .  $price . "<br>" .
    'Билет:' . ' ' .  $ticket . "<br>";

$headers  = 'MIME-Version: 1.0' . "\r\n";
$headers .= 'Content-type: text/html; charset=UTF-8' . "\r\n";

if (mail("info@enlightenedminds.io", $subject, $message, $headers)) {
    header('Location: https:/enlightenedminds.io/success/');
} else {
    echo "Ошибка отправки почты. Пожалуйста, повторите попытку позже.";
}
