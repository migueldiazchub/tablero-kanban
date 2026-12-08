<?php
require "common.php";

function getProject()
{
    try {
        $owner = testInput($_GET["owner"]);
        $pname = testInput($_GET["pname"]);

        $pList = json_decode(getFile("../data/projectList.json"));

        $exists = false;
        $projectFileName = "";
        foreach ($pList as $project) {
            if ($project->owner === $owner && $project->project_name === $pname) {
                $exists = true;
                $projectFileName = "$owner-$pname.json";
                break;
            }
        }

        if (!$exists) {
            throw new Exception("El proyecto no existe");
        } else {
            $projectData = getFile("../data/projects/$projectFileName");
            echo $projectData;
        }
    } catch (Exception $e) {
        echo $e;
    }
}

getProject();
