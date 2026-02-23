// 1. Install the latest updates for the OS
sudo apt update
sudo apt upgrade -y

// 2. Install the tasksel package
sudo apt install -y tasksel

// 3. Install the server with the LAMP stack
sudo tasksel install lamp-server

// 4. Create configuration file for the todolist app
sudo mkdir /etc/apache2/sites-available/todolist.conf

// 5. Add the following configuration to the file
 "<VirtualHost *:80>
    ServerName www.todolist.me
    ServerAdmin webmaster@localhost
    DocumentRoot /var/www/todolist

    ErrorLog ${APACHE_LOG_DIR}/error.log
    CustomLog ${APACHE_LOG_DIR}/access.log combined
</VirtualHost>" | sudo tee /etc/apache2/sites-available/todolist.conf

// 6. Create the todolist directory
sudo mkdir /var/www/todolist

// 7. Copy the todolist files to the directory
sudo cp -r ../todolist/* /var/www/todolist/

// 8. Modify the permissions for the todolist directory
sudo chown -R www-data:www-data /var/www/todolist

// 9. Enable the todolist site and restart Apache
sudo a2ensite todolist
sudo systemctl restart apache2