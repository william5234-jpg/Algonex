import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { fetchEligibleStudents } from '../api'

function EligibleStudents() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      try {
        const data = await fetchEligibleStudents()
        setStudents(data)
      } catch (err) {
        console.error('Failed to load eligible students:', err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading eligible students...</p>
      </div>
    )
  }

  return (
    <div className="animate-in">
      <div className="page-header">
        <h2>Eligible Students</h2>
        <p>Students who meet placement criteria (CGPA ≥ 7.0 + Python skill)</p>
      </div>

      {/* Eligibility criteria card */}
      <div className="glass-card animate-in" style={{
        marginBottom: '1.5rem',
        background: 'rgba(16, 185, 129, 0.04)',
        borderColor: 'rgba(16, 185, 129, 0.12)'
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: '1rem',
          flexWrap: 'wrap'
        }}>
          <div style={{
            width: '44px', height: '44px', borderRadius: 'var(--radius-md)',
            background: 'rgba(16, 185, 129, 0.12)', display: 'flex',
            alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem'
          }}>
            ✅
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: '0.15rem' }}>
              Placement Eligibility Criteria
            </div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              CGPA ≥ 7.0 &nbsp;•&nbsp; "Python" must be in skills list
            </div>
          </div>
          <div style={{
            background: 'rgba(16, 185, 129, 0.12)',
            color: 'var(--accent-emerald)',
            padding: '0.4rem 1rem',
            borderRadius: '100px',
            fontSize: '0.85rem',
            fontWeight: 600
          }}>
            {students.length} student{students.length !== 1 ? 's' : ''} eligible
          </div>
        </div>
      </div>

      {/* Student cards grid */}
      {students.length > 0 ? (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '1.25rem'
        }}>
          {students.map((s) => (
            <Link
              key={s.id}
              to={`/students/${s.id}`}
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <div className="glass-card animate-in" style={{
                cursor: 'pointer',
                transition: 'all 0.25s ease',
              }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-4px)'
                  e.currentTarget.style.borderColor = 'rgba(16, 185, 129, 0.3)'
                  e.currentTarget.style.boxShadow = '0 8px 32px rgba(16, 185, 129, 0.1)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.borderColor = 'var(--border-glass)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                  <div style={{
                    width: '48px', height: '48px', borderRadius: 'var(--radius-md)',
                    background: 'var(--gradient-success)', display: 'flex',
                    alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.25rem', fontWeight: 700, color: 'white'
                  }}>
                    {s.name.charAt(0).toUpperCase()}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: '1.05rem' }}>{s.name}</div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                      {s.role}
                    </div>
                  </div>
                  <div style={{
                    fontSize: '1.5rem', fontWeight: 700,
                    color: 'var(--accent-emerald)'
                  }}>
                    {s.cgpa}
                  </div>
                </div>

                {/* Skills */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', marginBottom: '0.75rem' }}>
                  {s.skills?.map((skill, i) => (
                    <span key={i} className="skill-badge" style={{
                      background: skill === 'Python' ? 'rgba(16, 185, 129, 0.12)' : undefined,
                      color: skill === 'Python' ? 'var(--accent-emerald)' : undefined,
                      borderColor: skill === 'Python' ? 'rgba(16, 185, 129, 0.2)' : undefined,
                    }}>
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Projects */}
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  📁 {s.projects?.length || 0} project{s.projects?.length !== 1 ? 's' : ''}
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="glass-card">
          <div className="empty-state">
            <div className="empty-icon">🎓</div>
            <h3>No eligible students yet</h3>
            <p>Students need CGPA ≥ 7.0 and Python skill to be eligible</p>
            <Link to="/add" className="btn btn-primary">➕ Add Student</Link>
          </div>
        </div>
      )}
    </div>
  )
}

export default EligibleStudents
