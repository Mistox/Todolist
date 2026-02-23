<?php
require_once('dao/ListDao.php');
class ListService {
    private $db;
    private $dao;
    private $result;

    public function __construct($db) {
        $this->db = $db;
        $this->dao = new ListDao($db);
    }

    //  Executes the corresponding action before returning the result
    public function activeAction() {
        $action = $_REQUEST['action'];
        switch($action) {
            case "readAll" :
                $this->result = $this->dao->readAll();
                break;
            case "read" :
                $this->result = $this->dao->read($_GET['id']);
                break;
            case "create" :
                $this->result = $this->dao->create($_GET['name']);
                break;
            case "update" :
                $this->result = $this->dao->update($_GET['id'],$_GET['name'], $_GET['desc'],$_GET['statusId']);
                break;
            case "delete" :
                $this->result = $this->dao->delete($_GET['id']);
                break;
            case "deleteAll" :
                $this->result = $this->dao->deleteAll();
                break;
            default :
                http_response_code(404);
                echo "404";
        }
        return $this->result;
    }

    // Executes the active action, converts the response to JSON if necessary, and then displays it
    public function execute() {
        $this->activeAction();
        $response = $this->result;
        echo (is_array($response)) ? json_encode($this->result) : $response;
    }

}
?>