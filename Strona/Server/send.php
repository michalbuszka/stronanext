<?php
//adres na ktory ma przychodzic mail 
$destAddr = "michnet23@gmail.com";

$json = file_get_contents('php://input');
$obj = json_decode($json);
$message = "
<html>
<head>
<title>$obj->subject</title>
</head>
<body>
<table>
<tr>
<b>Temat:</b> $obj->subject 
</tr>
<tr>
<b>Imię:</b> $obj->firstName 
</tr>
<tr>
<b>Nazwisko:</b> $obj->lastName 
</tr>
<tr>
<b>Firma:</b> $obj->company 
</tr>
<tr>
<b>E-mail:</b> $obj->email 
</tr>
<tr>
<b>Numer telefonu: </b> $obj->phoneNum 
</tr>
<tr>
<b>Treść:</b> $obj->message 
</tr>
</table>
</body>
</html>
";
$headers = "MIME-Version: 1.0" . "\r\n";
$headers .= "Content-type:text/html;charset=UTF-8" . "\r\n";
if (($obj->subject != "") && ($obj->firstName!= "") && ($obj->lastName != "") &&  ( $obj->email != "" )  && ($obj->message != "") )
{
    mail($destAddr, "[Formularz ze strony www] $obj->subject", $message, $headers);
    echo json_encode(["errorCode" => 0]);
}
else
{
    echo json_encode(["errorCode" => 1]);
}







?>