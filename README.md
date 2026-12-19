# Internship Application Tracker

A full-stack MERN application that helps users manage and track their internship and job applications in one place.

## Features

- Add new internship and job applications.
- View all saved applications.
- Update application status.
- Delete applications.
- Search applications by company name or role.
- Filter applications by status.
- Dashboard showing total applications, interviews, and selected applications.
- MongoDB database integration for persistent storage.
- Backend validation and API error handling.

## Technologies Used

- **Frontend:** React.js, Vite, HTML, CSS, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas
- **ODM:** Mongoose
- **Development Tools:** VS Code, Git, GitHub, Code0

## Project Architecture

The project follows a client-server architecture.

```text
Frigga-MERN-Assessment/
│
├── client/
│   └── src/
│       ├── App.jsx
│       ├── App.css
│       └── index.css
│
├── server/
│   ├── models/
│   │   └── Application.js
│   ├── routes/
│   │   └── applications.js
│   ├── index.js
│   └── .env
│
├── .github/
│   └── copilot-instructions.md
│
└── README.md
```

### Data Flow

1. The user interacts with the React frontend.
2. React sends HTTP requests to the Express REST API.
3. Express handles requests through application routes.
4. Mongoose communicates with MongoDB Atlas.
5. The API returns responses and React updates the interface.

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/applications` | Fetch all applications |
| POST | `/api/applications` | Add an application |
| PATCH | `/api/applications/:id` | Update application status |
| DELETE | `/api/applications/:id` | Delete an application |

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Clone the repository

```bash
git clone https://github.com/shirgayathri-png/Frigga-MERN-Assessment.git
cd Frigga-MERN-Assessment
```

### 2. Set up the backend

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
node index.js
```

The backend runs on `http://localhost:5000`.

### 3. Set up the frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed by Vite, usually `http://localhost:5173`.

## Testing and Validation

The following application workflows were manually tested:

- Adding applications and saving them to MongoDB.
- Retrieving saved applications after refreshing the browser.
- Updating application statuses.
- Deleting applications.
- Searching and filtering applications.
- Checking dashboard count updates.

Additional validation:
- Frontend production build completed successfully.
- ESLint checks completed successfully.
- Backend JavaScript syntax checks completed successfully.

No automated test suite is currently configured.

## AI-Assisted Development Experience – Code0

Code0 and its Copilot CLI workflow were used to explore and review the project during development.

### Development Activities

1. **Repository Exploration:** Used the AI development workflow to inspect the React frontend, Express backend, MongoDB model, and project structure. Independently reviewed the files and understood the application flow.

2. **Code Review:** Used AI assistance to identify potential issues in API response handling, validation, and CRUD operations. Independently checked the suggested improvements before applying changes.

3. **Build and Lint Verification:** Used the CLI workflow to run frontend build and lint checks and backend syntax checks. Verified that the checks completed successfully.

4. **Project Documentation:** Generated repository-specific development instructions and reviewed the resulting `.github/copilot-instructions.md` file.

The Code0 VS Code panel displayed an authorization issue during setup. The CLI-based review workflow was used where available. Code changes were reviewed and tested independently.

## Screenshots / Demo

The application can be run locally by following the installation instructions above.

Screenshots of the application interface will be added here.

## Future Improvements

- Add user authentication.
- Add automated backend and frontend tests.
- Deploy the application for public access.
- Improve user-facing error notifications.

## Author

**Gayathri Shirgire**

GitHub: [shirgayathri-png](https://github.com/shirgayathri-png)
