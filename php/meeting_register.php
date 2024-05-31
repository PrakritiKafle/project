<?php
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "educational_website";

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$name = $_POST['name'];
$email = $_POST['email'];
$event = $_POST['event'];

$sql = "INSERT INTO meeting_registrations (name, email, event) VALUES ('$name', '$email', '$event')";

if ($conn->query($sql) === TRUE) {
    echo "Registration submitted successfully";
} else {
    echo "Error: " . $sql . "<br>" . $conn->error;
}

$conn->close();
?>
