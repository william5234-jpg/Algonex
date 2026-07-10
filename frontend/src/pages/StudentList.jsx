import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { fetchStudents, searchStudents, deleteStudent } from '../api'

function StudentList() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [toast, setToast] = useState(null)

  async function loadStudents() {
    try {
      setLoading(true)
      const data = await fetchStudents()
      setStudents(data)
    } catch (err) {
      console.error('Failed to load students:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadStudents()
  }, [])

  useEffect(() => {
    const timer = setTimeout(async () => {
      if (searchQuery.trim()) {
        try {
          const data = await searchStudents(searchQuery)
          setStudents(data)
        } catch (err) {
          console.error('Search failed:', err)
        }
      } else {
        loadStudents()
      }
    }, 300)

    return () => clearTimeout(timer)
  }, [searchQuery])

  async function handleDelete(id, name) {
    if (!window.confirm(`Delete student "${name}"?`)) return
    try {
      await deleteStudent(id)
      setStudents(prev => prev.filter(s => s.id !== id))
      showToast(`${name} has been removed`, 'success')
    } catch (err) {
      showToast('Failed to delete student', 'error')
    }
  }

  function showToast(message, type) {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading students...</p>
      </div>
    )
  }

  return (
    <div className="animate-in">
      <div className="page-header">
        <h2>All Students</h2>
        <p>Manage and view student profiles</p>
      </div>

      <div className="toolbar">
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search by name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            id="student-search"
          />
        </div>
        <Link to="/add" className="btn btn-primary">
          ➕ Add Student
        </Link>
      </div>

      <div className="glass-card">
        {students.length > 0 ? (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>CGPA</th>
                  <th>Target Role</th>
                  <th>Projects</th>
                  <th>Skills</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s) => (
                  <tr key={s.id}>
                    <td style={{ color: 'var(--text-muted)', fontFamily: 'monospace', fontSize: '0.8rem' }}>
                      #{s.id}
                    </td>
                    <td>
                      <Link
                        to={`/students/${s.id}`}
                        style={{ color: 'var(--accent-blue)', textDecoration: 'none', fontWeight: 600 }}
                      >
                        {s.name}
                      </Link>
                    </td>
                    <td>
                      <span style={{
                        fontWeight: 600,
                        color: s.cgpa >= 7 ? 'var(--accent-emerald)' : 'var(--accent-amber)'
                      }}>
                        {s.cgpa}
                      </span>
                    </td>
                    <td>{s.role}</td>
                    <td style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                      {s.projects?.length || 0} project{s.projects?.length !== 1 ? 's' : ''}
                    </td>
                    <td>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.2rem', maxWidth: '200px' }}>
                        {s.skills?.slice(0, 3).map((sk, i) => (
                          <span key={i} className="skill-badge">{sk}</span>
                        ))}
                        {s.skills?.length > 3 && (
                          <span className="skill-badge" style={{ opacity: 0.5 }}>+{s.skills.length - 3}</span>
                        )}
                      </div>
                    </td>
                    <td>
                      <span className={`badge ${s.eligible ? 'eligible' : 'not-eligible'}`}>
                        {s.eligible ? '✓ Eligible' : '✗ Not Eligible'}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.35rem' }}>
                        <Link
                          to={`/students/${s.id}`}
                          className="btn btn-secondary btn-sm"
                          title="View"
                        >
                          👁
                        </Link>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(s.id, s.name)}
                          title="Delete"
                        >
                          🗑
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <h3>{searchQuery ? 'No results found' : 'No students yet'}</h3>
            <p>{searchQuery ? 'Try a different search term' : 'Add your first student to get started'}</p>
            {!searchQuery && (
              <Link to="/add" className="btn btn-primary">➕ Add Student</Link>
            )}
          </div>
        )}
      </div>

      {/* Student count */}
      {students.length > 0 && (
        <div style={{
          textAlign: 'center', padding: '1rem',
          color: 'var(--text-muted)', fontSize: '0.8rem'
        }}>
          Showing {students.length} student{students.length !== 1 ? 's' : ''}
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className={`toast ${toast.type}`}>
          {toast.message}
        </div>
      )}
    </div>
  )
}

export default StudentList
