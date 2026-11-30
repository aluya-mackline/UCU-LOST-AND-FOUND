 -- UCU Lost-and-Found - Fictional Sample Data
USE ucu_lost_found;

INSERT INTO Users (name, email, password_hash, role) VALUES
('Student', 'student@ucu.ac.ug', 'hashed_student123', 'student'),
('Okello', 'okello@ucu.ac.ug', 'hashed_okello123', 'student'),
('Admin', 'admin@ucu.ac.ug', 'hashed_admin123', 'admin');

INSERT INTO Reports (user_id, title, type, category, description, date, location, private_details, status) VALUES
(1, 'Keys with red keyring', 'Found', 'Keys', 'Set of keys found under a chair', '2026-12-01', 'N5B', 'Blue sticker on back', 'Open'),
(2, 'Keys with blue keyring', 'Lost', 'Keys', 'Lost keys with blue keyring', '2026-12-01', 'N5B', NULL, 'Open');

INSERT INTO Claims (report_id, claimant_id, private_evidence, status) VALUES
(1, 2, 'Inscription on back of keyring', 'pending');