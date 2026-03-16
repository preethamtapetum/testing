<!-- IP Track - Start -->
<?php
date_default_timezone_set('Asia/Kolkata');
$actual_link = (isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on' ? "https" : "http") . "://$_SERVER[HTTP_HOST]$_SERVER[REQUEST_URI]";
$ddate=date("d-m-Y");
$dtime=date("h:i:sa");
$ipaddress=$_SERVER['REMOTE_ADDR'];

$ip = "Date:".$ddate." Time: ".$dtime." IP Address: ".$ipaddress." URL: ".$actual_link. PHP_EOL;
$ip.= "Name: ".$_POST['name']." Email: ".$_POST['email']." Phone: ".$_POST['phone']." comment: ".$_POST['comment']. PHP_EOL;
file_put_contents("failed_log.txt", "$ip", FILE_APPEND);
?>
<!-- IP Track - End -->