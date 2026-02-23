<?php
    // Include the database file
    require_once('utils/Database.php');
    $db = new Database();
    
    // Check if the request is a GET
    if(isset($_GET['action'])) {
        require_once('service/ListService.php');
        $listService = new ListService($db);
        $listService->execute();
    } else {
        require('./index.html');
    }
?>