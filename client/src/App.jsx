import { useState, useEffect } from 'react'
import './App.css'

function App() {
   const [applications, setApplications] = useState([])
  const [company, setCompany] = useState('')
  const [role, setRole] = useState('')
  const [status, setStatus] = useState('Applied')
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')

  useEffect(() => {
  fetch('http://localhost:5000/api/applications')
    .then((response) => {
      if (!response.ok) {
        throw new Error('Failed to fetch applications')
      }
      return response.json()
    })
    .then((data) => {
      if (Array.isArray(data)) {
        setApplications(data)
      } else {
        throw new Error('Invalid server response')
      }
    })
    .catch((error) => console.log('Error:', error))
}, [])
 const addApplication = async (e) => {
  e.preventDefault()

  if (!company.trim() || !role.trim()) return

  const newApplication = {
    company,
    role,
    status,
    date: new Date().toLocaleDateString()
  }

  try {
    const response = await fetch('http://localhost:5000/api/applications', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(newApplication)
    })

    if (!response.ok) {
  throw new Error('Failed to add application')
}

const savedApplication = await response.json()

    setApplications([...applications, savedApplication])
    setCompany('')
    setRole('')
    setStatus('Applied')
  } catch (error) {
    console.log('Error adding application:', error)
  }
}

  const deleteApplication = async (id) => {
  try {
   const response = await fetch(`http://localhost:5000/api/applications/${id}`, {
  method: 'DELETE'
})

if (!response.ok) {
  throw new Error('Failed to delete application')
}

    setApplications(
      applications.filter((app) => app._id !== id)
    )
  } catch (error) {
    console.log('Error deleting application:', error)
  }
}
 const updateStatus = async (id, newStatus) => {
  try {
    const response = await fetch(`http://localhost:5000/api/applications/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ status: newStatus })
    })
if (!response.ok) {
  throw new Error('Failed to update application status')
}

const updatedApplication = await response.json()

    setApplications(
      applications.map((app) =>
        app._id === id ? updatedApplication : app
      )
    )
  } catch (error) {
    console.log('Error updating status:', error)
  }
}
const filteredApplications = applications.filter((app) =>
  (
    app.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
    app.role.toLowerCase().includes(searchTerm.toLowerCase())
  ) &&
  (
    statusFilter === 'All' || app.status === statusFilter
  )
)
  return (
    <div className="app">
      <header>
        <h1>Internship Tracker</h1>
        <p>Track your applications and career journey.</p>
      </header>

      <section className="stats">
        <div className="stat-card">
          <h3>Total Applications</h3>
          <h2>{applications.length}</h2>
        </div>

        <div className="stat-card">
          <h3>Interviews</h3>
          <h2>{applications.filter(a => a.status === 'Interview').length}</h2>
        </div>

        <div className="stat-card">
          <h3>Selected</h3>
          <h2>{applications.filter(a => a.status === 'Selected').length}</h2>
        </div>
      </section>

      <section className="form-section">
        <h2>Add New Application</h2>

        <form onSubmit={addApplication}>
          <input
            type="text"
            placeholder="Company Name"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />

          <input
            type="text"
            placeholder="Job Role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option>Applied</option>
            <option>Assessment</option>
            <option>Interview</option>
            <option>Selected</option>
            <option>Rejected</option>
          </select>

          <button type="submit">Add Application</button>
        </form>
      </section>

      <section className="applications">
        <h2>My Applications</h2>

        <input
  type="text"
  placeholder="Search by company or role..."
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
/>
<select
  value={statusFilter}
  onChange={(e) => setStatusFilter(e.target.value)}
>
  <option>All</option>
  <option>Applied</option>
  <option>Assessment</option>
  <option>Interview</option>
  <option>Selected</option>
  <option>Rejected</option>
</select>

        {applications.length === 0 ? (
          <p>No applications added yet.</p>
        ) : (
          filteredApplications.map((app) => (
            <div className="application-card" key={app._id}>
              <div>
                <h3>{app.company}</h3>
                <p>{app.role}</p>
                <p>{app.date}</p>
                <select
  value={app.status}
onChange={(e) => updateStatus(app._id, e.target.value)}
>
  <option>Applied</option>
  <option>Assessment</option>
  <option>Interview</option>
  <option>Selected</option>
  <option>Rejected</option>
</select>
              </div>

              <button onClick={() => deleteApplication(app._id)}>
                Delete
              </button>
            </div>
          ))
        )}
      </section>
    </div>
  )
}

export default App
