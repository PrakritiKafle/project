<?php
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "educational_website";

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
} else {
    echo "Connected successfully to the database.<br>";
}

// Check if the table exists
$tableExists = $conn->query("SHOW TABLES LIKE 'applications'")->num_rows > 0;
if ($tableExists) {
    echo "Table 'applications' exists. Dropping the table...<br>";
    
    // Drop the existing table
    if ($conn->query("DROP TABLE applications") === TRUE) {
        echo "Table 'applications' dropped successfully.<br>";
    } else {
        echo "Error dropping table: " . $conn->error . "<br>";
    }
} else {
    echo "Table 'applications' does not exist.<br>";
}

// Create the new table
$createTableSQL = "
CREATE TABLE applications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    course VARCHAR(255) NOT NULL,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)";

if ($conn->query($createTableSQL) === TRUE) {
    echo "Table 'applications' created successfully.<br>";
} else {
    echo "Error creating table: " . $conn->error . "<br>";
}

// Close connection
$conn->close();

