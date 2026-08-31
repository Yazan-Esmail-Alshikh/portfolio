import React, { useState } from 'react'
import { PortfolioData, ProjectItem } from '../../types/portfolio'
import { fileToBase64, fileToBase64Compressed } from '../../firebase'
import {
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
  Upload,
  Layers,
  Smartphone,
  X,
  Edit3,
  Check,
} from 'lucide-react'
import { T, mono, serif, cardGlassStyle, inputStyle, iconBtnStyle } from '../adminStyles'

interface TabProjectsProps {
  formState: PortfolioData
  onChange: (d: PortfolioData) => void
}

export default function TabProjects({ formState, onChange }: TabProjectsProps) {
  const { projects } = formState
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(null)
  const [newTag, setNewTag] = useState('')

  const updateProjects = (newProjects: ProjectItem[]) => {
    onChange({ ...formState, projects: newProjects })
  }

  const openCreateDrawer = () => {
    const newProj: ProjectItem = {
      id: `proj-${Date.now()}`,
      name: '',
      sub: '',
      desc: '',
      stack: ['Flutter', 'REST APIs'],
      googlePlay: '',
      appStore: '',
      githubUrl: '',
      liveUrl: '',
      image: null,
      visible: true,
      order: projects.length + 1,
    }
    setEditingProject(newProj)
    setDrawerOpen(true)
  }

  const openEditDrawer = (proj: ProjectItem) => {
    setEditingProject({ ...proj })
    setDrawerOpen(true)
  }

  const closeDrawer = () => {
    setDrawerOpen(false)
    setEditingProject(null)
    setNewTag('')
  }

  const saveProjectInDrawer = () => {
    if (!editingProject) return
    if (!editingProject.name.trim()) {
      alert('Please enter a project name.')
      return
    }

    const existingIndex = projects.findIndex((p) => p.id === editingProject.id)
    if (existingIndex >= 0) {
      const updated = [...projects]
      updated[existingIndex] = editingProject
      updateProjects(updated)
    } else {
      updateProjects([...projects, editingProject])
    }
    closeDrawer()
  }

  const deleteProject = (id: string) => {
    if (confirm('Are you sure you want to delete this project?')) {
      updateProjects(projects.filter((p) => p.id !== id))
    }
  }

  const moveProject = (index: number, direction: 'up' | 'down') => {
    const newProjects = [...projects]
    const targetIdx = direction === 'up' ? index - 1 : index + 1
    if (targetIdx < 0 || targetIdx >= newProjects.length) return
    const temp = newProjects[index]
    newProjects[index] = newProjects[targetIdx]
    newProjects[targetIdx] = temp
    updateProjects(newProjects)
  }

  const toggleVisibility = (id: string) => {
    updateProjects(
      projects.map((p) => (p.id === id ? { ...p, visible: !p.visible } : p))
    )
  }

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0] && editingProject) {
      const base64 = await fileToBase64Compressed(e.target.files[0], 800, 600)
      setEditingProject({ ...editingProject, image: base64 })
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', position: 'relative' }}>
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
            MODULE 02 / PORTFOLIO CATALOG
          </div>
          <h2 style={{ ...serif, fontSize: '28px', margin: 0, color: T.ivory, letterSpacing: '-0.02em' }}>
            Projects CMS
          </h2>
        </div>
        <button
          onClick={openCreateDrawer}
          style={{
            background: `linear-gradient(135deg, ${T.brass} 0%, #E8C870 100%)`,
            color: '#0A0A0B',
            border: 'none',
            borderRadius: '8px',
            padding: '12px 22px',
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
          <Plus size={16} /> Add New Project
        </button>
      </div>

      {/* Projects List Grid */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {projects.map((proj, idx) => (
          <div
            key={proj.id}
            style={{
              ...cardGlassStyle,
              padding: '20px 24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '20px',
              opacity: proj.visible ? 1 : 0.55,
              transition: 'all 0.2s',
            }}
          >
            {/* Left Project Info */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '18px', flex: 1, minWidth: 0 }}>
              <div
                style={{
                  ...mono,
                  fontSize: '13px',
                  color: T.brass,
                  fontWeight: 700,
                  background: 'rgba(212, 169, 78, 0.1)',
                  border: `1px solid ${T.brass}`,
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                #{idx + 1}
              </div>

              {proj.image ? (
                <img
                  src={proj.image}
                  alt={proj.name}
                  style={{
                    width: '48px',
                    height: '48px',
                    objectFit: 'cover',
                    borderRadius: '8px',
                    border: `1.5px solid ${T.brass}`,
                    boxShadow: `0 4px 10px ${T.brassGlow}`,
                    flexShrink: 0,
                  }}
                />
              ) : (
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    background: 'rgba(212,169,78,0.1)',
                    border: `1px dashed ${T.brass}`,
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    ...serif,
                    fontSize: '16px',
                    fontWeight: 700,
                    color: T.brass,
                    flexShrink: 0,
                  }}
                >
                  {proj.name ? proj.name.charAt(0).toUpperCase() : 'P'}
                </div>
              )}

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <h3
                    style={{
                      ...serif,
                      fontSize: '18px',
                      margin: 0,
                      color: T.ivory,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {proj.name}
                  </h3>
                  <span style={{ ...mono, fontSize: '10px', color: T.brass, opacity: 0.85, flexShrink: 0 }}>
                    {proj.sub}
                  </span>
                </div>
                <div style={{ display: 'flex', gap: '6px', marginTop: '6px', flexWrap: 'wrap' }}>
                  {proj.stack.slice(0, 4).map((st, i) => (
                    <span
                      key={i}
                      style={{
                        ...mono,
                        fontSize: '9px',
                        background: 'rgba(107, 92, 165, 0.2)',
                        border: '1px solid rgba(107, 92, 165, 0.4)',
                        color: T.grey,
                        padding: '2px 8px',
                        borderRadius: '10px',
                      }}
                    >
                      {st}
                    </span>
                  ))}
                  {proj.stack.length > 4 && (
                    <span style={{ ...mono, fontSize: '9px', color: T.grey, opacity: 0.6 }}>
                      +{proj.stack.length - 4} more
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
              <button
                onClick={() => moveProject(idx, 'up')}
                disabled={idx === 0}
                style={{ ...iconBtnStyle, opacity: idx === 0 ? 0.3 : 1 }}
                title="Move Up"
              >
                <ArrowUp size={14} />
              </button>
              <button
                onClick={() => moveProject(idx, 'down')}
                disabled={idx === projects.length - 1}
                style={{ ...iconBtnStyle, opacity: idx === projects.length - 1 ? 0.3 : 1 }}
                title="Move Down"
              >
                <ArrowDown size={14} />
              </button>
              <button
                onClick={() => toggleVisibility(proj.id)}
                style={iconBtnStyle}
                title={proj.visible ? 'Hide from Portfolio' : 'Show on Portfolio'}
              >
                {proj.visible ? <Eye size={14} color={T.emerald} /> : <EyeOff size={14} color={T.grey} />}
              </button>
              <button
                onClick={() => openEditDrawer(proj)}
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
                <Edit3 size={14} /> Edit Project
              </button>
              <button
                onClick={() => deleteProject(proj.id)}
                style={{ ...iconBtnStyle, color: T.rose }}
                title="Delete"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ── Slide-Over Aside Panel ─────────────────────────────────── */}
      {drawerOpen && editingProject && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 100, display: 'flex', justifyContent: 'flex-end' }}>
          {/* Backdrop Blur Overlay */}
          <div
            onClick={closeDrawer}
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(0, 0, 0, 0.7)',
              backdropFilter: 'blur(8px)',
              animation: 'fadeIn 0.2s ease-out',
            }}
          />

          {/* Aside Panel Body */}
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
            {/* Panel Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '28px' }}>
              <div>
                <div style={{ ...mono, fontSize: '10px', color: T.brass, letterSpacing: '0.15em' }}>
                  PROJECT EDITOR
                </div>
                <h2 style={{ ...serif, fontSize: '22px', color: T.ivory, margin: '4px 0 0' }}>
                  {projects.some((p) => p.id === editingProject.id) ? 'Edit Project' : 'Create New Project'}
                </h2>
              </div>
              <button
                onClick={closeDrawer}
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

            {/* Drawer Form Fields */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', flex: 1 }}>
              <div>
                <label style={{ ...mono, fontSize: '11px', color: T.brass }}>PROJECT NAME</label>
                <input
                  type="text"
                  value={editingProject.name}
                  onChange={(e) => setEditingProject({ ...editingProject, name: e.target.value })}
                  placeholder="e.g. TMKN | تمكن"
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={{ ...mono, fontSize: '11px', color: T.brass }}>SUBTITLE / CATEGORY</label>
                <input
                  type="text"
                  value={editingProject.sub}
                  onChange={(e) => setEditingProject({ ...editingProject, sub: e.target.value })}
                  placeholder="e.g. Educational Platform"
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={{ ...mono, fontSize: '11px', color: T.brass }}>DESCRIPTION</label>
                <textarea
                  rows={4}
                  value={editingProject.desc}
                  onChange={(e) => setEditingProject({ ...editingProject, desc: e.target.value })}
                  placeholder="Describe the platform architecture, features..."
                  style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.6 }}
                />
              </div>

              {/* Tech Stack Chips */}
              <div>
                <label style={{ ...mono, fontSize: '11px', color: T.brass, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Layers size={13} /> LIVE TECH STACK CHIPS
                </label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '10px' }}>
                  {editingProject.stack.map((st, sIdx) => (
                    <span
                      key={sIdx}
                      style={{
                        ...mono,
                        fontSize: '11px',
                        background: 'rgba(107, 92, 165, 0.25)',
                        border: `1px solid ${T.indigo}`,
                        color: T.ivory,
                        padding: '4px 10px',
                        borderRadius: '16px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                      }}
                    >
                      {st}
                      <button
                        type="button"
                        onClick={() => {
                          const newStack = editingProject.stack.filter((_, i) => i !== sIdx)
                          setEditingProject({ ...editingProject, stack: newStack })
                        }}
                        style={{ background: 'none', border: 'none', color: T.rose, cursor: 'pointer', padding: 0 }}
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input
                    type="text"
                    placeholder="Add technology tag..."
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && newTag.trim()) {
                        e.preventDefault()
                        setEditingProject({
                          ...editingProject,
                          stack: [...editingProject.stack, newTag.trim()],
                        })
                        setNewTag('')
                      }
                    }}
                    style={{ ...inputStyle, flex: 1, padding: '10px 12px' }}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (newTag.trim()) {
                        setEditingProject({
                          ...editingProject,
                          stack: [...editingProject.stack, newTag.trim()],
                        })
                        setNewTag('')
                      }
                    }}
                    style={{
                      background: T.indigo,
                      color: T.ivory,
                      border: 'none',
                      borderRadius: '8px',
                      padding: '10px 16px',
                      cursor: 'pointer',
                      ...mono,
                      fontSize: '12px',
                    }}
                  >
                    + Add Tag
                  </button>
                </div>
              </div>

              {/* Links */}
              <div>
                <label style={{ ...mono, fontSize: '11px', color: T.brass, display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Smartphone size={13} /> GOOGLE PLAY STORE LINK
                </label>
                <input
                  type="text"
                  value={editingProject.googlePlay || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, googlePlay: e.target.value })}
                  placeholder="https://play.google.com/..."
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={{ ...mono, fontSize: '11px', color: T.brass, display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Smartphone size={13} /> APPLE APP STORE LINK
                </label>
                <input
                  type="text"
                  value={editingProject.appStore || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, appStore: e.target.value })}
                  placeholder="https://apps.apple.com/..."
                  style={inputStyle}
                />
              </div>

              {/* Base64 Image */}
              <div>
                <label style={{ ...mono, fontSize: '11px', color: T.brass, marginBottom: '8px', display: 'block' }}>
                  PROJECT THUMBNAIL (Base64 Upload)
                </label>
                <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                  {editingProject.image ? (
                    <img
                      src={editingProject.image}
                      alt={editingProject.name}
                      style={{
                        width: '100px',
                        height: '60px',
                        objectFit: 'cover',
                        borderRadius: '8px',
                        border: `1.5px solid ${T.brass}`,
                      }}
                    />
                  ) : (
                    <div
                      style={{
                        width: '100px',
                        height: '60px',
                        background: 'rgba(0,0,0,0.4)',
                        border: '1px dashed rgba(245,243,238,0.2)',
                        borderRadius: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        ...mono,
                        fontSize: '10px',
                        color: T.grey,
                      }}
                    >
                      No Image
                    </div>
                  )}
                  <label
                    style={{
                      background: 'rgba(212, 169, 78, 0.15)',
                      border: `1px solid ${T.brass}`,
                      color: T.brass,
                      padding: '10px 16px',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontSize: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      ...mono,
                    }}
                  >
                    <Upload size={14} /> Upload Image (Base64)
                    <input type="file" accept="image/*" onChange={handleImageUpload} style={{ display: 'none' }} />
                  </label>
                </div>
              </div>
            </div>

            {/* Drawer Footer Actions */}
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
                onClick={saveProjectInDrawer}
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
                <Check size={16} /> Save Project
              </button>
              <button
                onClick={closeDrawer}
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
