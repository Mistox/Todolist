<?php
    class ListDao {
        private $db;
        public function __construct($db) {
            $this->db = $db;
        }
    
        public function readAll() {
            $conn = $this->db->getConnection();
            $sql = "SELECT * FROM task INNER JOIN status ON task.status_id = status.status_id ORDER BY status.status_id";
            $stmt = $conn->prepare($sql);
            $stmt->execute();
            $result = $stmt->fetchAll(PDO::FETCH_ASSOC);
            return $result;
        }

        public function read($id) {
            $conn = $this->db->getConnection();
            $sql = "SELECT * FROM task WHERE task_id = :id";
            $stmt = $conn->prepare($sql);
            $stmt->bindParam(':id', $id);
            $stmt->execute();
            $result = $stmt->fetch(PDO::FETCH_ASSOC);
            return $result;
        }
    
        public function create($name) {
            $conn = $this->db->getConnection();
            $sql = "INSERT INTO task (task_name,status_id) VALUES (:name, 1)";
            $stmt = $conn->prepare($sql);
            $stmt->bindParam(':name', $name);
            $stmt->execute();
            $result = $stmt->rowCount();
            return $result;
        }

        public function update($id, $name, $desc,$status_id) {
            $conn = $this->db->getConnection();
            $sql = "UPDATE task SET task_name = :name, task_desc = :desc, status_id = :status_id WHERE task_id = :id";
            $stmt = $conn->prepare($sql);
            $stmt->bindParam(':id', $id);
            $stmt->bindParam(':name', $name);
            $stmt->bindParam(':desc', $desc);
            $stmt->bindParam(':status_id', $status_id);
            $stmt->execute();
            $result = $stmt->rowCount();
            return $result;
        }

        public function delete($id) {
            $conn = $this->db->getConnection();
            $sql = "DELETE FROM task WHERE task_id = :id";
            $stmt = $conn->prepare($sql);
            $stmt->bindParam(':id', $id);
            $stmt->execute();
            $result = $stmt->rowCount();
            return $result;
        }

        public function deleteAll() {
            $conn = $this->db->getConnection();
            $sql = "DELETE FROM task";
            $stmt = $conn->prepare($sql);
            $stmt->execute();
            $result = $stmt->rowCount();
            return $result;
        }
    }
?>