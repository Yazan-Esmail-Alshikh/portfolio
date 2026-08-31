import React, { useState } from 'react'
import { PortfolioData, ExperienceItem, EducationItem } from '../../types/portfolio'
import { Plus, Trash2, Award, Calendar, Building, CheckCircle2, Eye, EyeOff, Edit3, X, Check, Layers, GraduationCap } from 'lucide-react'
import { T, mono, serif, cardGlassStyle, inputStyle, iconBtnStyle } from '../adminStyles'

interface TabExperienceProps {
  formState: PortfolioData
  onChange: (d: PortfolioData) => void
}

export default function TabExperience({ formState, onChange }: TabExperienceProps) {
  const { experiences, education } = formState

  // Experience Aside State
  const [expAsideOpen, setExpAsideOpen] = useState(false)
  const [editingExp, setEditingExp] = useState<ExperienceItem | null>(null)
  const [newBullet, setNewBullet] = useState('')

  // Education Aside State
  const [eduAsideOpen, setEduAsideOpen] = useState(false)
  const [editingEdu, setEditingEdu] = useState<EducationItem | null>(null)

  const updateExperiences = (newExp: ExperienceItem[]) => {
    onChange({ ...formState, experiences: newExp })
  }

  const updateEducation = (newEdu: EducationItem[]) => {
    onChange({ ...formState, education: newEdu })
  }

  // ── Experience Handlers ──
  const openCreateExpAside = () => {
    const newItem: ExperienceItem = {
      id: `exp-${Date.now()}`,
      role: '',
      company: '',
      period: '',
      scope: '',
      bullets: [],
      stack: ['Flutter', 'REST APIs'],
      current: false,
      visible: true,
      order: experiences.length + 1,
    }
    setEditingExp(newItem)
    setExpAsideOpen(true)
  }

  const openEditExpAside = (exp: ExperienceItem) => {
    setEditingExp({ ...exp })
    setExpAsideOpen(true)
  }

  const closeExpAside = () => {
    setExpAsideOpen(false)
    setEditingExp(null)
    setNewBullet('')
  }

  const saveExperience = () => {
    if (!editingExp) return
    if (!editingExp.role.trim()) {
      alert('Please enter a role / position title.')
      return
    }

    const existingIdx = experiences.findIndex((x) => x.id === editingExp.id)
    if (existingIdx >= 0) {
      const updated = [...experiences]
      updated[existingIdx] = editingExp
      updateExperiences(updated)
    } else {
      updateExperiences([editingExp, ...experiences])
    }
    closeExpAside()
  }

  const deleteExperience = (id: string) => {
    if (confirm('Are you sure you want to delete this position?')) {
      updateExperiences(experiences.filter((x) => x.id !== id))
    }
  }

  // ── Education Handlers ──
  const openCreateEduAside = () => {
    const newItem: EducationItem = {
      id: `edu-${Date.now()}`,
      institution: '',
      degree: '',
      field: '',
      period: '',
    }
    setEditingEdu(newItem)
    setEduAsideOpen(true)
  }

  const openEditEduAside = (edu: EducationItem) => {
    setEditingEdu({ ...edu })
    setEduAsideOpen(true)
  }

  const closeEduAside = () => {
    setEduAsideOpen(false)
    setEditingEdu(null)
  }

  const saveEducation = () => {
    if (!editingEdu) return
    if (!editingEdu.institution.trim()) {
      alert('Please enter institution name.')
      return
    }

    const existingIdx = education.findIndex((e) => e.id === editingEdu.id)
    if (existingIdx >= 0) {
      const updated = [...education]
      updated[existingIdx] = editingEdu
      updateEducation(updated)
    } else {
      updateEducation([...education, editingEdu])
    }
    closeEduAside()
  }

  const deleteEducation = (id: string) => {
    if (confirm('Are you sure you want to delete this degree?')) {
      updateEducation(education.filter((e) => e.id !== id))
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', position: 'relative' }}>
      {/* Top Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div
            style={{
              ...mono,
              fontSize: '10px',
              color: T.brass,
              letterSpacing: '0.2em',
              marginBottom: '6px',
            }}
          >
            MODULE 03 / CAREER TRACK
          </div>
          <h2 style={{ ...serif, fontSize: '28px', margin: 0, color: T.ivory, letterSpacing: '-0.02em' }}>
            Experience & Education
          </h2>
        </div>
        <button
          onClick={openCreateExpAside}
          style={{
            background: `linear-gradient(135deg, ${T.brass} 0%, #E8C870 100%)`,
            color: '#0A0A0B',
            border: 'none',
            borderRadius: '8px',
            padding: '12px 20px',
            fontSize: '13px',
            fontWeight: 600,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            ...mono,
            boxShadow: `0 6px 18px ${T.brassGlow}`,
          }}
        >
          <Plus size={16} /> Add Position
        </button>
      </div>

      {/* Experiences List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {experiences.map((exp) => (
          <div
            key={exp.id}
            style={{
              ...cardGlassStyle,
              padding: '20px 24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '20px',
              opacity: exp.visible ? 1 : 0.55,
              transition: 'all 0.2s',
            }}
          >
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <h3 style={{ ...serif, fontSize: '18px', margin: 0, color: T.ivory }}>
                  {exp.role}
                </h3>
                <span style={{ ...mono, fontSize: '11px', color: T.brass }}>
                  @ {exp.company}
                </span>
                <span style={{ ...mono, fontSize: '10px', color: T.grey, opacity: 0.7, marginLeft: 'auto' }}>
                  {exp.period}
                </span>
              </div>
              <p style={{ ...mono, fontSize: '11px', color: T.grey, margin: '6px 0 0', opacity: 0.85, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {exp.scope}
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
              <button
                type="button"
                onClick={() => {
                  updateExperiences(
                    experiences.map((x) => (x.id === exp.id ? { ...x, visible: !x.visible } : x))
                  )
                }}
                style={iconBtnStyle}
                title={exp.visible ? 'Hide from Portfolio' : 'Show on Portfolio'}
              >
                {exp.visible ? <Eye size={14} color={T.emerald} /> : <EyeOff size={14} color={T.grey} />}
              </button>

              <button
                type="button"
                onClick={() => openEditExpAside(exp)}
                style={{
                  ...iconBtnStyle,
                  color: T.brass,
                  borderColor: T.brass,
                  background: 'rgba(212, 169, 78, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '12px',
                  ...mono,
                }}
              >
                <Edit3 size={14} /> Edit Position
              </button>

              <button
                type="button"
                onClick={() => deleteExperience(exp.id)}
                style={{ ...iconBtnStyle, color: T.rose }}
                title="Delete"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ── Slide-Over Aside Panel for Experience ───────────────────────── */}
      {expAsideOpen && editingExp && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 100, display: 'flex', justifyContent: 'flex-end' }}>
          <div
            onClick={closeExpAside}
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(0, 0, 0, 0.7)',
              backdropFilter: 'blur(8px)',
              animation: 'fadeIn 0.2s ease-out',
            }}
          />

          <aside
            style={{
              position: 'relative',
              zIndex: 10,
              width: '520px',
              maxWidth: '90vw',
              height: '100vh',
              background: '#0E0E14',
              borderLeft: `1px solid ${T.brass}`,
              boxShadow: '-10px 0 40px rgba(0, 0, 0, 0.8), 0 0 30px rgba(212,169,78,0.15)',
              display: 'flex',
              flexDirection: 'column',
              padding: '32px',
              overflowY: 'auto',
              animation: 'slideInRight 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '28px' }}>
              <div>
                <div style={{ ...mono, fontSize: '10px', color: T.brass, letterSpacing: '0.15em' }}>
                  EXPERIENCE POSITION EDITOR
                </div>
                <h2 style={{ ...serif, fontSize: '22px', color: T.ivory, margin: '4px 0 0' }}>
                  {experiences.some((x) => x.id === editingExp.id) ? 'Edit Position' : 'Create Position'}
                </h2>
              </div>
              <button
                onClick={closeExpAside}
                style={{
                  background: 'rgba(245,243,238,0.06)',
                  border: '1px solid rgba(245,243,238,0.15)',
                  color: T.ivory,
                  borderRadius: '50%',
                  width: '36px',
                  height: '36px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', flex: 1 }}>
              <div>
                <label style={{ ...mono, fontSize: '11px', color: T.brass, display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Award size={13} /> ROLE / POSITION
                </label>
                <input
                  type="text"
                  value={editingExp.role}
                  onChange={(e) => setEditingExp({ ...editingExp, role: e.target.value })}
                  placeholder="e.g. Senior Flutter Developer"
                  style={inputStyle}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ ...mono, fontSize: '11px', color: T.brass, display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Building size={13} /> COMPANY NAME
                  </label>
                  <input
                    type="text"
                    value={editingExp.company}
                    onChange={(e) => setEditingExp({ ...editingExp, company: e.target.value })}
                    placeholder="e.g. Ultrawares"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={{ ...mono, fontSize: '11px', color: T.brass, display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Calendar size={13} /> PERIOD
                  </label>
                  <input
                    type="text"
                    value={editingExp.period}
                    onChange={(e) => setEditingExp({ ...editingExp, period: e.target.value })}
                    placeholder="e.g. 2026/01 – Present"
                    style={inputStyle}
                  />
                </div>
              </div>

              <div>
                <label style={{ ...mono, fontSize: '11px', color: T.brass }}>SCOPE & ARCHITECTURE SUMMARY</label>
                <input
                  type="text"
                  value={editingExp.scope}
                  onChange={(e) => setEditingExp({ ...editingExp, scope: e.target.value })}
                  placeholder="e.g. Led mobile development of TMKN education app..."
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={{ ...mono, fontSize: '11px', color: T.brass, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <CheckCircle2 size={13} /> RESPONSIBILITIES & ACHIEVEMENTS (BULLETS)
                </label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '10px' }}>
                  {editingExp.bullets.map((bullet, bIdx) => (
                    <div key={bIdx} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                      <input
                        type="text"
                        value={bullet}
                        onChange={(e) => {
                          const val = e.target.value
                          const newBullets = [...editingExp.bullets]
                          newBullets[bIdx] = val
                          setEditingExp({ ...editingExp, bullets: newBullets })
                        }}
                        style={{ ...inputStyle, flex: 1 }}
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const newBullets = editingExp.bullets.filter((_, i) => i !== bIdx)
                          setEditingExp({ ...editingExp, bullets: newBullets })
                        }}
                        style={{ ...iconBtnStyle, color: T.rose }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <input
                    type="text"
                    placeholder="Add bullet achievement point..."
                    value={newBullet}
                    onChange={(e) => setNewBullet(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && newBullet.trim()) {
                        e.preventDefault()
                        setEditingExp({
                          ...editingExp,
                          bullets: [...editingExp.bullets, newBullet.trim()],
                        })
                        setNewBullet('')
                      }
                    }}
                    style={{ ...inputStyle, flex: 1 }}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (newBullet.trim()) {
                        setEditingExp({
                          ...editingExp,
                          bullets: [...editingExp.bullets, newBullet.trim()],
                        })
                        setNewBullet('')
                      }
                    }}
                    style={{
                      background: T.brass,
                      color: '#0A0A0B',
                      border: 'none',
                      borderRadius: '8px',
                      padding: '10px 16px',
                      cursor: 'pointer',
                      ...mono,
                      fontSize: '12px',
                      fontWeight: 600,
                    }}
                  >
                    + Add Bullet
                  </button>
                </div>
              </div>

              <div>
                <label style={{ ...mono, fontSize: '11px', color: T.brass, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Layers size={13} /> STACK TAGS (Comma Separated)
                </label>
                <input
                  type="text"
                  value={editingExp.stack.join(', ')}
                  onChange={(e) => {
                    const arr = e.target.value.split(',').map((s) => s.trim()).filter(Boolean)
                    setEditingExp({ ...editingExp, stack: arr })
                  }}
                  placeholder="e.g. Flutter, BLoC, GraphQL"
                  style={inputStyle}
                />
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                gap: '12px',
                paddingTop: '24px',
                marginTop: '24px',
                borderTop: '1px solid rgba(245, 243, 238, 0.08)',
              }}
            >
              <button
                onClick={saveExperience}
                style={{
                  flex: 1,
                  background: `linear-gradient(135deg, ${T.brass} 0%, #E8C870 100%)`,
                  color: '#0A0A0B',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '14px',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  ...mono,
                  boxShadow: `0 6px 18px ${T.brassGlow}`,
                }}
              >
                <Check size={16} /> Save Position
              </button>
              <button
                onClick={closeExpAside}
                style={{
                  background: 'transparent',
                  border: '1px solid rgba(245,243,238,0.2)',
                  color: T.ivory,
                  borderRadius: '8px',
                  padding: '14px 20px',
                  fontSize: '13px',
                  cursor: 'pointer',
                  ...mono,
                }}
              >
                Cancel
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* ── Education Header & List ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px' }}>
        <h3 style={{ ...serif, fontSize: '22px', margin: 0, color: T.brass, display: 'flex', alignItems: 'center', gap: '8px' }}>
          <GraduationCap size={20} /> Academic Degrees & Credentials
        </h3>
        <button
          onClick={openCreateEduAside}
          style={{
            background: 'rgba(107, 92, 165, 0.25)',
            border: `1px solid ${T.indigo}`,
            color: T.ivory,
            borderRadius: '8px',
            padding: '10px 18px',
            fontSize: '12px',
            fontWeight: 600,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            ...mono,
          }}
        >
          <Plus size={14} /> Add Academic Degree
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {education.map((edu) => (
          <div
            key={edu.id}
            style={{
              ...cardGlassStyle,
              padding: '20px 24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '20px',
            }}
          >
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <h4 style={{ ...serif, fontSize: '17px', margin: 0, color: T.ivory }}>
                  {edu.institution}
                </h4>
                <span style={{ ...mono, fontSize: '11px', color: T.brass }}>
                  {edu.degree}
                </span>
                <span style={{ ...mono, fontSize: '10px', color: T.grey, opacity: 0.7, marginLeft: 'auto' }}>
                  {edu.period}
                </span>
              </div>
              <p style={{ ...mono, fontSize: '11px', color: T.grey, margin: '4px 0 0', opacity: 0.85 }}>
                {edu.field}
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
              <button
                type="button"
                onClick={() => openEditEduAside(edu)}
                style={{
                  ...iconBtnStyle,
                  color: T.brass,
                  borderColor: T.brass,
                  background: 'rgba(212, 169, 78, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '12px',
                  ...mono,
                }}
              >
                <Edit3 size={14} /> Edit Degree
              </button>

              <button
                type="button"
                onClick={() => deleteEducation(edu.id)}
                style={{ ...iconBtnStyle, color: T.rose }}
                title="Delete"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ── Slide-Over Aside Panel for Education ───────────────────────── */}
      {eduAsideOpen && editingEdu && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 100, display: 'flex', justifyContent: 'flex-end' }}>
          <div
            onClick={closeEduAside}
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(0, 0, 0, 0.7)',
              backdropFilter: 'blur(8px)',
              animation: 'fadeIn 0.2s ease-out',
            }}
          />

          <aside
            style={{
              position: 'relative',
              zIndex: 10,
              width: '480px',
              maxWidth: '90vw',
              height: '100vh',
              background: '#0E0E14',
              borderLeft: `1px solid ${T.indigo}`,
              boxShadow: '-10px 0 40px rgba(0, 0, 0, 0.8), 0 0 30px rgba(107,92,165,0.2)',
              display: 'flex',
              flexDirection: 'column',
              padding: '32px',
              overflowY: 'auto',
              animation: 'slideInRight 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '28px' }}>
              <div>
                <div style={{ ...mono, fontSize: '10px', color: T.brass, letterSpacing: '0.15em' }}>
                  ACADEMIC CREDENTIAL EDITOR
                </div>
                <h2 style={{ ...serif, fontSize: '22px', color: T.ivory, margin: '4px 0 0' }}>
                  {education.some((e) => e.id === editingEdu.id) ? 'Edit Academic Degree' : 'Create Academic Degree'}
                </h2>
              </div>
              <button
                onClick={closeEduAside}
                style={{
                  background: 'rgba(245,243,238,0.06)',
                  border: '1px solid rgba(245,243,238,0.15)',
                  color: T.ivory,
                  borderRadius: '50%',
                  width: '36px',
                  height: '36px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', flex: 1 }}>
              <div>
                <label style={{ ...mono, fontSize: '11px', color: T.brass }}>INSTITUTION NAME</label>
                <input
                  type="text"
                  value={editingEdu.institution}
                  onChange={(e) => setEditingEdu({ ...editingEdu, institution: e.target.value })}
                  placeholder="e.g. Syrian Virtual University (SVU)"
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={{ ...mono, fontSize: '11px', color: T.brass }}>DEGREE TITLE</label>
                <input
                  type="text"
                  value={editingEdu.degree}
                  onChange={(e) => setEditingEdu({ ...editingEdu, degree: e.target.value })}
                  placeholder="e.g. Bachelor of Science in Information Technology (BIT)"
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={{ ...mono, fontSize: '11px', color: T.brass }}>FIELD OF STUDY</label>
                <input
                  type="text"
                  value={editingEdu.field}
                  onChange={(e) => setEditingEdu({ ...editingEdu, field: e.target.value })}
                  placeholder="e.g. Software Engineering & Mobile Computing"
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={{ ...mono, fontSize: '11px', color: T.brass }}>PERIOD</label>
                <input
                  type="text"
                  value={editingEdu.period}
                  onChange={(e) => setEditingEdu({ ...editingEdu, period: e.target.value })}
                  placeholder="e.g. 2021 – 2025"
                  style={inputStyle}
                />
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                gap: '12px',
                paddingTop: '24px',
                marginTop: '24px',
                borderTop: '1px solid rgba(245, 243, 238, 0.08)',
              }}
            >
              <button
                onClick={saveEducation}
                style={{
                  flex: 1,
                  background: `linear-gradient(135deg, ${T.brass} 0%, #E8C870 100%)`,
                  color: '#0A0A0B',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '14px',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  ...mono,
                  boxShadow: `0 6px 18px ${T.brassGlow}`,
                }}
              >
                <Check size={16} /> Save Degree
              </button>
              <button
                onClick={closeEduAside}
                style={{
                  background: 'transparent',
                  border: '1px solid rgba(245,243,238,0.2)',
                  color: T.ivory,
                  borderRadius: '8px',
                  padding: '14px 20px',
                  fontSize: '13px',
                  cursor: 'pointer',
                  ...mono,
                }}
              >
                Cancel
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  )
}
