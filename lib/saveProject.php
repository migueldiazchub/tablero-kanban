<?php
require "common.php";

function saveProject()
{
    $postBody = json_decode(file_get_contents("php://input"));
    $location = testInput($postBody->location);
    $project = json_decode(getFile("../data/projects/$location"));

    $cards = $postBody->cards;
    $project->cards = $cards;

    $project = json_encode($project);
    writeFile("../data/projects/$location", $project);
}

saveProject();
