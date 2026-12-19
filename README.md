# Internship Application Tracker

A full-stack web application built using the MERN stack to help users manage and track their internship and job applications in one place.

## Technologies Used

- **MongoDB** – Database
- **Express.js** – Backend framework
- **React.js** – Frontend library
- **Node.js** – Runtime environment
- **CSS** – Styling

## Features

- Add new internship and job applications.
- View all saved applications.
- Update application status.
- Delete applications.
- Search applications by company name or job role.
- Filter applications by status.
- Dashboard showing total applications, interviews and selected applications.
- MongoDB database integration for persistent storage.

## Project Structure

```text
Frigga-MERN-Assessment/
├── client/
│   └── React frontend
├── server/
│   ├── models/
│   ├── routes/
│   └── index.js
└── .gitignore
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/shirgiregayathri-png/Frigga-MERN-Assessment.git
cd Frigga-MERN-Assessment
```

### 2. Setup Backend

```bash
cd server
npm install
```

Create a `.env` file inside the server folder and add your MongoDB connection string:

```env
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
node index.js
```

### 3. Setup Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed in the terminal.

## Author

**Gayathri Shirgire**

GitHub: [shirgiregayathri-png](https://github.com/shirgiregayathri-png)
