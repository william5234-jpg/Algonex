import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { fetchStats, fetchStudents } from '../api'

function Dashboard() {
  const [stats, setStats] = useState(null)
  const [recentStudents, setRecentStudents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadData() {
      try {
        const [statsData, studentsData] = await Promise.all([
          fetchStats(),
          fetchStudents()
        ])
        setStats(statsData)
        setRecentStudents(studentsData.slice(-5).reverse())
      } catch (err) {
        console.error('Failed to load dashboard data:', err)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [])

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading dashboard...</p>
      </div>
    )
  }

  return (
    <div className="animate-in">
      <div className="page-header">
        <h2>Dashboard</h2>
        <p>Student placement readiness overview</p>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        <div className="stat-card blue animate-in">
          <div className="stat-icon blue">👥</div>
          <div className="stat-info">
            <h3>{stats?.total || 0}</h3>
            <p>Total Students</p>
          </div>
        </div>

        <div className="stat-card green animate-in">
          <div className="stat-icon green">✅</div>
          <div className="stat-info">
            <h3>{stats?.eligible_count || 0}</h3>
            <p>Eligible</p>
          </div>
        </div>

        <div className="stat-card amber animate-in">
          <div className="stat-icon amber">⚠️</div>
          <div className="stat-info">
            <h3>{stats?.not_eligible_count || 0}</h3>
            <p>Not Eligible</p>
          </div>
        </div>

        <div className="stat-card violet animate-in">
          <div className="stat-icon violet">🎯</div>
          <div className="stat-info">
            <h3>{stats?.unique_skills?.length || 0}</h3>
            <p>Unique Skills</p>
          </div>
        </div>
      </div>

      {/* Topper & Skills Section */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginBottom: '2rem' }}>
        {/* Topper Card */}
        <div className="glass-card animate-in">
          <h3 style={{ fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.75px', color: 'var(--text-muted)', marginBottom: '1rem' }}>
            🏆 Top Performer
          </h3>
          {stats?.topper ? (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem' }}>
                <div style={{
                  width: '48px', height: '48px', borderRadius: 'var(--radius-md)',
                  background: 'var(--gradient-primary)', display: 'flex', alignItems: 'center',
                  justifyContent: 'center', fontSize: '1.25rem', fontWeight: 700, color: 'white'
                }}>
                  {stats.topper.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '1.05rem' }}>{stats.topper.name}</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                    CGPA: {stats.topper.cgpa} · {stats.topper.role}
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                {stats.topper.skills?.map((skill, i) => (
                  <span key={i} className="skill-badge">{skill}</span>
                ))}
              </div>
            </div>
          ) : (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No students yet</p>
          )}
        </div>

        {/* All Unique Skills */}
        <div className="glass-card animate-in">
          <h3 style={{ fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.75px', color: 'var(--text-muted)', marginBottom: '1rem' }}>
            🧩 All Unique Skills
          </h3>
          {stats?.unique_skills?.length > 0 ? (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
              {stats.unique_skills.map((skill, i) => (
                <span key={i} className="skill-badge">{skill}</span>
              ))}
            </div>
          ) : (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No skills recorded yet</p>
          )}
        </div>
      </div>

      {/* Recent Students Table */}
      <div className="glass-card animate-in">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 style={{ fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.75px', color: 'var(--text-muted)' }}>
            📋 Recent Students
          </h3>
          <Link to="/students" className="btn btn-secondary btn-sm">
            View All →
          </Link>
        </div>

        {recentStudents.length > 0 ? (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>CGPA</th>
                  <th>Target Role</th>
                  <th>Skills</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentStudents.map((s) => (
                  <tr key={s.id}>
                    <td>
                      <Link to={`/students/${s.id}`} style={{ color: 'var(--accent-blue)', textDecoration: 'none', fontWeight: 500 }}>
                        {s.name}
                      </Link>
                    </td>
                    <td style={{ fontWeight: 600 }}>{s.cgpa}</td>
                    <td>{s.role}</td>
                    <td>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem' }}>
                        {s.skills?.slice(0, 3).map((sk, i) => (
                          <span key={i} className="skill-badge">{sk}</span>
                        ))}
                        {s.skills?.length > 3 && (
                          <span className="skill-badge" style={{ opacity: 0.6 }}>+{s.skills.length - 3}</span>
                        )}
                      </div>
                    </td>
                    <td>
                      <span className={`badge ${s.eligible ? 'eligible' : 'not-eligible'}`}>
                        {s.eligible ? '✓ Eligible' : '✗ Not Eligible'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <h3>No students yet</h3>
            <p>Add your first student to get started</p>
            <Link to="/add" className="btn btn-primary">➕ Add Student</Link>
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard
