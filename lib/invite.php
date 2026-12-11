<?php
require "common.php";
session_start();

try {
    $postBody = json_decode(file_get_contents("php://input"));
    $owner = testInput($postBody->owner);
    $projectName = testInput($postBody->projectName);
    $guestName = testInput($postBody->invited);
    if ($guestName === $_SESSION["username"]) {
        throw new Exception("No puedes invitarte a ti mismo");
    }

    $userList = json_decode(getFile("../data/users.json"));
    $userExists = false;
    foreach ($userList as $user) {
        if ($user->username === $guestName) {
            $userExists = true;
        }
    }
    if (!$userExists) {
        throw new Exception("No existe un usuario con ese nombre");
    }

    $projectList = json_decode(getFile("../data/projectList.json"));
    $projectExists = false;
    foreach ($projectList as $project) {
        if ($project->owner === $owner && $project->project_name === $projectName) {
            $projectExists = true;

            foreach ($project->guests as $guest) {
                if ($guest === $guestName) {
                    throw new Exception("El usuario ya ha sido invitado");
                }
            }
            $project->guests[] = $guestName;
            break;
        }
    }

    if (!$projectExists) {
        throw new Exception("El proyecto no existe");
    } else {
        $projectList = json_encode($projectList);
        writeFile("../data/projectList.json", $projectList);
        echo "$guestName ha sido invitado";
    }
} catch (Exception $e) {
    echo $e->getMessage();
}
