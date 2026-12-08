<?php
function testInput($data)
{
    if ($data == NULL) {
        return "";
    }
    $data = trim($data);
    $data = stripslashes($data);
    $data = htmlspecialchars($data);
    return $data;
}

function getFile($location)
{
    $file = fopen($location, "r");
    $data = fread($file, filesize($location));
    fclose($file);
    return $data;
}

function writeFile($location, $data)
{
    try {
        $file = fopen($location, "w");
        $data = fwrite($file, $data);
        fclose($file);
    } catch (Exception $e) {
        echo $e;
    }
}
