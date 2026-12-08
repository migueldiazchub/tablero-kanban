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

function getProject()
{
    try {
        $owner = testInput($_GET["owner"]);
        $pname = testInput($_GET["pname"]);

        $pListFile = fopen("../data/projectList.json", "r");
        $pList = json_decode(fread($pListFile, filesize("../data/projectList.json")));
        fclose($pListFile);

        $exists = false;
        $projectFileName = "";
        foreach ($pList as $project) {
            if ($project->owner === $owner && $project->project_name === $pname) {
                $exists = true;
                $projectFileName = "$owner-$pname.json";
            }
        }

        if (!$exists) {
            throw new Exception("El proyecto no existe");
        } else {
            $projectFile = fopen("../data/projects/$projectFileName", "r");
            $projectData = fread($projectFile, filesize("../data/projects/$projectFileName"));
            fclose($projectFile);
            echo $projectData;
        }
    } catch (Exception $e) {
        echo $e;
    }
}

getProject();
