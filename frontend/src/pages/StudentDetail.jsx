import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { fetchStudent, deleteStudent } from '../api'

function StudentDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [student, setStudent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function load() {
      try {
        const data = await fetchStudent(id)
        setStudent(data)
      } catch (err) {
        setError('Student not found')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id])

  async function handleDelete() {
    if (!window.confirm(`Delete student "${student.name}"?`)) return
    try {
      await deleteStudent(student.id)
      navigate('/students')
    } catch (err) {
      alert('Failed to delete student')
    }
  }

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading student profile...</p>
      </div>
    )
  }

  if (error || !student) {
    return (
      <div className="animate-in">
        <Link to="/students" className="back-link">← Back to Students</Link>
        <div className="empty-state">
          <div className="empty-icon">😕</div>
          <h3>Student Not Found</h3>
          <p>The student you're looking for doesn't exist</p>
          <Link to="/students" className="btn btn-primary">View All Students</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="animate-in">
      <Link to="/students" className="back-link">← Back to Students</Link>

      {/* Header */}
      <div className="detail-header">
        <div className="detail-avatar">
          {student.name.charAt(0).toUpperCase()}
        </div>
        <div className="detail-info">
          <h2>{student.name}</h2>
          <div className="detail-meta">
            <span>ID: #{student.id}</span>
            <span>·</span>
            <span>{student.role}</span>
            <span>·</span>
            <span className={`badge ${student.eligible ? 'eligible' : 'not-eligible'}`}>
              {student.eligible ? '✓ Eligible for Placement' : '✗ Not Eligible'}
            </span>
          </div>
        </div>
      </div>

      {/* Detail Grid */}
      <div className="detail-grid">
        {/* Profile Info */}
        <div className="glass-card animate-in">
          <h3 style={{
            fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase',
            letterSpacing: '0.75px', color: 'var(--text-muted)', marginBottom: '1.25rem'
          }}>
            📋 Profile Information
          </h3>

          <div className="detail-section">
            <h4>Full Name</h4>
            <div className="value">{student.name}</div>
          </div>

          <div className="detail-section">
            <h4>Student ID</h4>
            <div className="value" style={{ fontFamily: 'monospace', fontSize: '0.95rem' }}>
              {Array.isArray(student.student_id)
                ? `${student.student_id[0]} / ${student.student_id[1]}`
                : student.student_id
              }
            </div>
          </div>

          <div className="detail-section">
            <h4>CGPA</h4>
            <div className="value" style={{
              color: student.cgpa >= 7 ? 'var(--accent-emerald)' : 'var(--accent-amber)',
              fontSize: '1.75rem'
            }}>
              {student.cgpa}
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginLeft: '0.35rem' }}>/10</span>
            </div>
          </div>

          <div className="detail-section">
            <h4>Target Role</h4>
            <div className="value">{student.role}</div>
          </div>
        </div>

        {/* Skills & Projects */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Skills */}
          <div className="glass-card animate-in">
            <h3 style={{
              fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase',
              letterSpacing: '0.75px', color: 'var(--text-muted)', marginBottom: '1rem'
            }}>
              🧩 Skills ({student.skills?.length || 0})
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {student.skills?.map((skill, i) => (
                <span key={i} className="skill-badge" style={{
                  padding: '0.35rem 0.8rem',
                  fontSize: '0.85rem'
                }}>
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div className="glass-card animate-in">
            <h3 style={{
              fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase',
              letterSpacing: '0.75px', color: 'var(--text-muted)', marginBottom: '1rem'
            }}>
              🚀 Projects ({student.projects?.length || 0})
            </h3>
            {student.projects?.map((project, i) => (
              <div key={i} className="project-item">
                <span className="project-icon">📁</span>
                {project}
              </div>
            ))}
          </div>

          {/* Eligibility Check */}
          <div className="glass-card animate-in" style={{
            background: student.eligible
              ? 'rgba(16, 185, 129, 0.06)'
              : 'rgba(244, 63, 94, 0.06)',
            borderColor: student.eligible
              ? 'rgba(16, 185, 129, 0.15)'
              : 'rgba(244, 63, 94, 0.15)'
          }}>
            <h3 style={{
              fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase',
              letterSpacing: '0.75px', color: 'var(--text-muted)', marginBottom: '1rem'
            }}>
              {student.eligible ? '✅' : '⚠️'} Eligibility Check
            </h3>
            <div style={{ fontSize: '0.9rem', lineHeight: '1.8' }}>
              <div>
                <span style={{ color: student.cgpa >= 7 ? 'var(--accent-emerald)' : 'var(--accent-rose)' }}>
                  {student.cgpa >= 7 ? '✓' : '✗'}
                </span>{' '}
                CGPA ≥ 7.0 — Current: {student.cgpa}
              </div>
              <div>
                <span style={{
                  color: student.skills?.includes('Python') ? 'var(--accent-emerald)' : 'var(--accent-rose)'
                }}>
                  {student.skills?.includes('Python') ? '✓' : '✗'}
                </span>{' '}
                Python skill — {student.skills?.includes('Python') ? 'Present' : 'Missing'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <div style={{ marginTop: '2rem', display: 'flex', gap: '0.75rem' }}>
        <button className="btn btn-danger" onClick={handleDelete}>
          🗑 Delete Student
        </button>
      </div>
    </div>
  )
}

export default StudentDetail
