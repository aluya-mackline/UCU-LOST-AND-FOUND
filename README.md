 UCU Campus Lost-and-Found Web App - CSC1202

Repository: https://github.com/aluya-mackline/UCU-LOST-AND-FOUND
Deployed URL: working local version for demo (not deployed online yet) Live Demo: http://localhost:5173/
## Problem
At UCU, lost and found items are shared in scattered WhatsApp groups. Okello lost keys with a blue keyring in N5B. Namusoke found them but posted in a different group. There was no shared place to search, claim, or confirm return.

## Solution
One web app where students report Lost/Found items, search, claim with private evidence, and admin approves/rejects and confirms return. Works on mobile and desktop.

## Tech Stack
- Frontend: React (Vite)
- Backend: Node.js / Express
- Database: MySQL

## Prerequisites
- Node.js (v18 or later)
- MySQL
- Git

## Installation
1. Clone the repository:
   git clone https://github.com/aluya-mackline/UCU-LOST-AND-FOUND.git
   cd UCU-LOST-AND-FOUND
2. Backend:
   cd backend
   npm install
3. Frontend:
   cd ../frontend
   npm install

## Configuration
Backend uses environment variables for database connection. Create a .env file in backend/:
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=ucu_lost_found
PORT=3000
Do NOT commit .env or passwords to GitHub.

## Database Setup
1. Open MySQL and create database:
   CREATE DATABASE ucu_lost_found;
2. Run the setup script:
   mysql -u root -p ucu_lost_found < database/schema.sql
   (Tables are: Users, Reports, Claims - see Final Report Section 2 for fields)
3. Sample data is included in database/sample_data.sql

## Startup / How to Run
1. Backend - in one terminal:
   cd backend
   npm start
2. Frontend - in second terminal:
   cd frontend
   npm run dev
3. Open Chrome: http://localhost:5173/

## Demo Accounts (Fictional - for assessment)
- Student: student@ucu.ac.ug / student123
- Student 2: okello@ucu.ac.ug / okello123
- Admin: admin@ucu.ac.ug / admin123

## Features
- Register, Login, Logout
- Create/Edit Lost/Found reports
- Private identifying details - only reporter + admin
- Search by keyword, filter by category, location, date, Lost/Found, Open/Returned
- Claim with private evidence - only claimant + admin
- Cannot claim own found item
- Admin Approve/Reject, only one approved claim per item, Confirm Returned
- No claims after returned

## Testing
See Final Report Section 4 - 18 tests, 17 Pass, 1 Fail (full phrase search bug)

## Limitations / Future Work
- Full-phrase search fails, single word works
- Reject reason not saved/shown
- Categories: Keys, Electronics, Books, ID Cards - add Other

## Author
Aliya Mackline - UCU CSC1202