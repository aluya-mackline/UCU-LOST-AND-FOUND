-- UCU Lost-and-Found - Database Setup - CSC1202
CREATE DATABASE IF NOT EXISTS ucu_lost_found;
USE ucu_lost_found;

CREATE TABLE IF NOT EXISTS Users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(20) DEFAULT 'student'
);

CREATE TABLE IF NOT EXISTS Reports (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  title VARCHAR(150) NOT NULL,
  type VARCHAR(20) NOT NULL,
  category VARCHAR(50) NOT NULL,
  description TEXT NOT NULL,
  date DATE NOT NULL,
  location VARCHAR(100) NOT NULL,
  photo_url VARCHAR(255),
  private_details TEXT,
  status VARCHAR(20) DEFAULT 'Open',
  FOREIGN KEY (user_id) REFERENCES Users(id)
);

CREATE TABLE IF NOT EXISTS Claims (
  id INT AUTO_INCREMENT PRIMARY KEY,
  report_id INT NOT NULL,
  claimant_id INT NOT NULL,
  private_evidence TEXT NOT NULL,
  status VARCHAR(20) DEFAULT 'pending',
  FOREIGN KEY (report_id) REFERENCES Reports(id),
  FOREIGN KEY (claimant_id) REFERENCES Users(id)
);