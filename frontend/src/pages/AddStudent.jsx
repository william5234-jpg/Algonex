import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { addStudent } from '../api'

function AddStudent() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    cgpa: '',
    role: '',
    project1: '',
    project2: '',
    skills: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  function handleChange(e) {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)

    // Validation
    if (!formData.name.trim()) return setError('Name is required')
    if (!formData.cgpa || isNaN(formData.cgpa)) return setError('Valid CGPA is required')
    if (parseFloat(formData.cgpa) < 0 || parseFloat(formData.cgpa) > 10) return setError('CGPA must be between 0 and 10')
    if (!formData.role.trim()) return setError('Target role is required')
    if (!formData.skills.trim()) return setError('At least one skill is required')

    const projects = []
    if (formData.project1.trim()) projects.push(formData.project1.trim())
    if (formData.project2.trim()) projects.push(formData.project2.trim())

    if (projects.length === 0) return setError('At least one project is required')

    const skillsList = formData.skills
      .split(',')
      .map(s => s.trim())
      .filter(s => s.length > 0)

    try {
      setLoading(true)
      await addStudent({
        name: formData.name.trim(),
        cgpa: parseFloat(formData.cgpa),
        role: formData.role.trim(),
        projects,
        skills: skillsList,
      })
      navigate('/students')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const cgpaNum = parseFloat(formData.cgpa)
  const skillsList = formData.skills.split(',').map(s => s.trim()).filter(s => s)
  const hasPython = skillsList.some(s => s.toLowerCase() === 'python')
  const wouldBeEligible = !isNaN(cgpaNum) && cgpaNum >= 7 && hasPython

  return (
    <div className="animate-in">
      <Link to="/students" className="back-link">← Back to Students</Link>

      <div className="page-header">
        <h2>Add New Student</h2>
        <p>Register a student for placement readiness tracking</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem', alignItems: 'start' }}>
        {/* Form */}
        <div className="glass-card">
          <form onSubmit={handleSubmit} id="add-student-form">
            {error && (
              <div style={{
                padding: '0.75rem 1rem',
                background: 'rgba(244, 63, 94, 0.1)',
                border: '1px solid rgba(244, 63, 94, 0.2)',
                borderRadius: 'var(--radius-md)',
                color: 'var(--accent-rose)',
                fontSize: '0.875rem',
                marginBottom: '1.5rem'
              }}>
                ⚠️ {error}
              </div>
            )}

            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                className="form-input"
                placeholder="e.g. Rahul Sharma"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="cgpa">CGPA</label>
                <input
                  type="number"
                  id="cgpa"
                  name="cgpa"
                  className="form-input"
                  placeholder="e.g. 8.5"
                  step="0.01"
                  min="0"
                  max="10"
                  value={formData.cgpa}
                  onChange={handleChange}
                />
                <div className="form-hint">Scale of 0 to 10. Minimum 7.0 required for eligibility.</div>
              </div>

              <div className="form-group">
                <label htmlFor="role">Target Role</label>
                <input
                  type="text"
                  id="role"
                  name="role"
                  className="form-input"
                  placeholder="e.g. Full Stack Developer"
                  value={formData.role}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="project1">Project 1</label>
                <input
                  type="text"
                  id="project1"
                  name="project1"
                  className="form-input"
                  placeholder="e.g. E-commerce Website"
                  value={formData.project1}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="project2">Project 2</label>
                <input
                  type="text"
                  id="project2"
                  name="project2"
                  className="form-input"
                  placeholder="e.g. Chat Application"
                  value={formData.project2}
                  onChange={handleChange}
                />
                <div className="form-hint">Optional second project</div>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="skills">Skills</label>
              <input
                type="text"
                id="skills"
                name="skills"
                className="form-input"
                placeholder="e.g. Python, JavaScript, React, SQL"
                value={formData.skills}
                onChange={handleChange}
              />
              <div className="form-hint">Comma-separated. "Python" skill is required for eligibility.</div>
            </div>

            {/* Skills preview */}
            {skillsList.length > 0 && (
              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                  Skills Preview ({skillsList.length} unique):
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                  {skillsList.map((skill, i) => (
                    <span key={i} className="skill-badge">{skill}</span>
                  ))}
                </div>
              </div>
            )}

            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
                id="submit-student"
              >
                {loading ? '⏳ Adding...' : '✓ Add Student'}
              </button>
              <Link to="/students" className="btn btn-secondary">
                Cancel
              </Link>
            </div>
          </form>
        </div>

        {/* Live Preview Card */}
        <div className="glass-card" style={{ position: 'sticky', top: '2rem' }}>
          <h3 style={{
            fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase',
            letterSpacing: '0.75px', color: 'var(--text-muted)', marginBottom: '1rem'
          }}>
            👁 Live Preview
          </h3>

          <div style={{ marginBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
              <div style={{
                width: '44px', height: '44px', borderRadius: 'var(--radius-md)',
                background: formData.name ? 'var(--gradient-primary)' : 'var(--bg-glass)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.1rem', fontWeight: 700, color: 'white',
                transition: 'all 0.3s ease'
              }}>
                {formData.name ? formData.name.charAt(0).toUpperCase() : '?'}
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>
                  {formData.name || 'Student Name'}
                </div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                  {formData.role || 'Target Role'}
                </div>
              </div>
            </div>
          </div>

          <div style={{ fontSize: '0.85rem', marginBottom: '0.5rem' }}>
            <span style={{ color: 'var(--text-muted)' }}>CGPA: </span>
            <span style={{
              fontWeight: 600,
              color: cgpaNum >= 7 ? 'var(--accent-emerald)' : cgpaNum ? 'var(--accent-amber)' : 'var(--text-secondary)'
            }}>
              {formData.cgpa || '—'}
            </span>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <span className={`badge ${wouldBeEligible ? 'eligible' : 'not-eligible'}`}>
              {wouldBeEligible ? '✓ Would be Eligible' : '✗ Not Eligible Yet'}
            </span>
          </div>

          {!wouldBeEligible && (
            <div style={{
              fontSize: '0.78rem', color: 'var(--text-muted)',
              background: 'var(--bg-glass)', padding: '0.6rem 0.8rem',
              borderRadius: 'var(--radius-sm)'
            }}>
              <strong>Requirements:</strong>
              <div style={{ marginTop: '0.25rem' }}>
                {cgpaNum < 7 || isNaN(cgpaNum) ? '• CGPA ≥ 7.0' : '✓ CGPA ≥ 7.0'}
              </div>
              <div>
                {!hasPython ? '• "Python" in skills' : '✓ "Python" in skills'}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AddStudent
