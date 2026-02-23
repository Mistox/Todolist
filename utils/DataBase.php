<?php

class Database {
  private $conn;
  
  public function __construct() {
    $dsn = "mysql:host=localhost;port=3306;dbname=projettodo";
    $options = array(PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION);
    try {
      $this->conn = new PDO($dsn, "invite", "2xI52/[5pHo1xp-1", $options);
    } catch(PDOException $e) {
      die("Connexion à la base de données échouée : " . $e->getMessage());
    }
  }

  public function getConnection() {
    return $this->conn;
  }
}
