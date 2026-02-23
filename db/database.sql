CREATE TABLE `status`(
    `status_id` int(11) NOT NULL AUTO_INCREMENT,
    `status_name` varchar(255) NOT NULL,
    PRIMARY KEY (`status_id`)
);
CREATE TABLE `task` (
    `task_id` int(11) NOT NULL AUTO_INCREMENT,
    `task_name` varchar(255) NOT NULL,
    `task_desc` text,
    `status_id` int(11) NOT NULL,
    `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (`task_id`),
    FOREIGN KEY (`status_id`) REFERENCES `status`(`status_id`)
);

INSERT INTO `status`(`status_name`) VALUES('A faire'),('En cours'),('Terminé');