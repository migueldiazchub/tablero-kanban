<?php
require "common.php";
session_start();

try {
    $postBody = json_decode(file_get_contents("php://input"));
    $projectName = testInput($postBody->projectName);
    if ($projectName === "") {
        throw new Exception("El nombre no puede estar vacío");
    }

    $owner = "";
    if (isset($_SESSION["username"])) {
        $owner = $_SESSION["username"];
    } else {
        throw new Exception("No hay una sesión iniciada");
    }

    $newFileName = "$owner-$projectName.json";
    if (file_exists("../data/projects/$newFileName")) {
        throw new Exception("El proyecto ya existe");
    }
    $newFileData = array(
        "project_name" => $projectName,
        "cards" => []
    );

    $projectList = json_decode(getFile("../data/projectList.json"));
    $projectListNewItem = array(
        "owner" => $owner,
        "project_name" => $projectName,
        "guests" => []
    );
    $projectList[] = $projectListNewItem;

    $newFileData = json_encode($newFileData);
    writeFile("../data/projects/$newFileName", $newFileData);

    $projectList = json_encode($projectList);
    writeFile("../data/projectList.json", $projectList);

    echo "/src/board.php?owner=$owner&pname=$projectName";
} catch (Exception $e) {
    echo $e->getMessage();
}
