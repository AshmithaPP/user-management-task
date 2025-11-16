User & Partner Management UI (Frontend)

This is the frontend of the User & Partner Management UI — a web app that allows managing users and assigning countries. Users can be created, viewed, and edited. The app features a clean responsive layout and uses a mock API for CRUD operations.

Built using React (Vite), TypeScript, and TailwindCSS.

🛠️ Tech Stack

Frontend Framework: React.js (Vite)

Styling: TailwindCSS

State Management: React Hooks

API Integration: Mock API using json-server


 Features
Landing / Empty State

Shows when no users exist

Placeholder illustration/icon, headline: “Create a New User”

Subtext: “Add users and assign countries to get started.”

“+ New User” button opens Add User Modal

List Page

Table of users with columns: Username, User Code, Countries

Actions: View, Edit

“+ New User” button accessible at top right

Add / Edit User Modal

Fields: Username (required), User Code (optional), Assign Countries (multi-select)

Validations: Username required, at least one country must be selected

Buttons: Save, Cancel

On success, updates user list

View User Modal

Displays user details in read-only mode

Includes Edit button to switch to edit mode

UI / UX

Fully responsive layout (desktop, tablet, mobile)

Clean and minimal interface using TailwindCSS

Toast notifications for success/error messages

Reusable components: Modal, Input, Multi-select, Tag/Pill, Toast


 Setup Instructions

1️⃣ Clone the repository
git clone https://github.com/AshmithaPP/user-management-task
cd user-management

2️⃣ Install dependencies
npm install

3️⃣ Start the mock API
npm run server


Runs json-server on http://localhost:3001

4️⃣ Start the frontend
npm run dev


Frontend will run at http://localhost:5173

📂 Folder Structure
user-management/
├── src/
│   ├── components/   // Modal, Input, MultiSelect, Tag, Toast
│   ├── pages/        // LandingPage, ListPage
│   ├── services/     // API calls
│   ├── types/        // TypeScript interfaces
│   ├── App.tsx
│   └── main.tsx
├── public/
├── db.json           // Mock API data
├── package.json
├── tailwind.config.js
└── vite.config.ts



👩‍💻 Developer Info

Name: Ashmitha PP

Role: Web Developer

Email: ashmitha048@gmail.com

Phone: 8825909442

LinkedIn: linkedin.com/in/ashmitha-pp-6585a0261

GitHub: github.com/AshmithaPP

💬 Contact me if you face any issues while running the project or need clarification.