<?php
require "common.php";

try {
    $postBody = json_decode(file_get_contents("php://input"));
    $owner = testInput($postBody->owner);
    $projectName = testInput($postBody->projectName);
    $guestName = testInput($postBody->invited);

    $projectList = json_decode(getFile("../data/projectList.json"));
    $projectExists = false;
    foreach ($projectList as $project) {
        if ($project->owner === $owner && $project->project_name === $projectName) {
            $projectExists = true;

            $newGuestList = [];
            foreach ($project->guests as $guest) {
                if ($guest === $guestName) {
                    continue;
                } else {
                    $newGuestList[] = $guest;
                }
            }
            $project->guests = $newGuestList;
            break;
        }
    }
    if (!$projectExists) {
        throw new Exception("El proyecto no existe");
    } else {
        $projectList = json_encode($projectList);
        writeFile("../data/projectList.json", $projectList);
        echo "$guestName ha sido eliminado de la lista de invitados";
    }
} catch (Exception $e) {
    echo $e->getMessage();
}
