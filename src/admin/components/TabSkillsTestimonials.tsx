import React, { useState } from 'react'
import { PortfolioData, SkillGroup, TestimonialItem } from '../../types/portfolio'
import { fileToBase64, fileToBase64Compressed } from '../../firebase'
import { Plus, Trash2, Eye, EyeOff, Layers, MessageSquareQuote, X, Edit3, Check, Upload } from 'lucide-react'
import { T, mono, serif, sans, cardGlassStyle, inputStyle, iconBtnStyle } from '../adminStyles'

interface TabSkillsTestimonialsProps {
  formState: PortfolioData
  onChange: (d: PortfolioData) => void
}

export default function TabSkillsTestimonials({
  formState,
  onChange,
}: TabSkillsTestimonialsProps) {
  const { skillGroups, testimonials } = formState
  const [asideOpen, setAsideOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<TestimonialItem | null>(null)

  const updateSkillGroups = (groups: SkillGroup[]) => {
    onChange({ ...formState, skillGroups: groups })
  }

  const updateTestimonials = (items: TestimonialItem[]) => {
    onChange({ ...formState, testimonials: items })
  }

  const openCreateAside = () => {
    const newItem: TestimonialItem = {
      id: `test-${Date.now()}`,
      author: '',
      role: '',
      company: '',
      text: '',
      avatar: null,
      rating: 5,
      visible: true,
    }
    setEditingItem(newItem)
    setAsideOpen(true)
  }

  const openEditAside = (item: TestimonialItem) => {
    setEditingItem({ ...item })
    setAsideOpen(true)
  }

  const closeAside = () => {
    setAsideOpen(false)
    setEditingItem(null)
  }

  const saveTestimonial = () => {
    if (!editingItem) return
    if (!editingItem.author.trim()) {
      alert('Please enter author name.')
      return
    }

    const existingIdx = testimonials.findIndex((t) => t.id === editingItem.id)
    if (existingIdx >= 0) {
      const updated = [...testimonials]
      updated[existingIdx] = editingItem
      updateTestimonials(updated)
    } else {
      updateTestimonials([...testimonials, editingItem])
    }
    closeAside()
  }

  const deleteTestimonial = (id: string) => {
    if (confirm('Are you sure you want to delete this recommendation?')) {
      updateTestimonials(testimonials.filter((item) => item.id !== id))
    }
  }

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0] && editingItem) {
      const base64 = await fileToBase64Compressed(e.target.files[0], 400, 400)
      setEditingItem({ ...editingItem, avatar: base64 })
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', position: 'relative' }}>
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
          MODULE 04 / ENDORSEMENTS & CAPABILITIES
        </div>
        <h2 style={{ ...serif, fontSize: '28px', margin: 0, color: T.ivory, letterSpacing: '-0.02em' }}>
          Skills & Testimonials CMS
        </h2>
      </div>

      {/* Recommendations Section Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ ...serif, fontSize: '22px', margin: 0, color: T.brass, display: 'flex', alignItems: 'center', gap: '8px' }}>
          <MessageSquareQuote size={20} /> Client Recommendations (5-Star Ratings)
        </h3>
        <button
          onClick={openCreateAside}
          style={{
            background: `linear-gradient(135deg, ${T.brass} 0%, #E8C870 100%)`,
            color: '#0A0A0B',
            border: 'none',
            borderRadius: '8px',
            padding: '10px 18px',
            fontSize: '12px',
            fontWeight: 600,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            ...mono,
            boxShadow: `0 6px 18px ${T.brassGlow}`,
          }}
        >
          <Plus size={14} /> Add Recommendation
        </button>
      </div>

      {/* Testimonials List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {testimonials.map((t) => (
          <div
            key={t.id}
            style={{
              ...cardGlassStyle,
              padding: '20px 24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '20px',
              opacity: t.visible ? 1 : 0.55,
              transition: 'all 0.2s',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: 1, minWidth: 0 }}>
              {t.avatar ? (
                <img
                  src={t.avatar}
                  alt={t.author}
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: `1.5px solid ${T.brass}`,
                    flexShrink: 0,
                  }}
                />
              ) : (
                <div
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '50%',
                    background: `linear-gradient(135deg, ${T.indigo}, ${T.panel})`,
                    border: `1px solid ${T.brass}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    ...mono,
                    fontSize: '14px',
                    fontWeight: 600,
                    color: T.brass,
                    flexShrink: 0,
                  }}
                >
                  {t.author ? t.author.charAt(0).toUpperCase() : 'C'}
                </div>
              )}

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <h4 style={{ ...serif, fontSize: '17px', margin: 0, color: T.ivory }}>
                    {t.author}
                  </h4>
                  <span style={{ ...mono, fontSize: '11px', color: T.grey, opacity: 0.85 }}>
                    {t.role} {t.company ? `• ${t.company}` : ''}
                  </span>
                  <div style={{ display: 'flex', gap: '2px', color: T.brass, marginLeft: 'auto' }}>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span key={star} style={{ fontSize: '13px', opacity: star <= t.rating ? 1 : 0.25 }}>
                        ★
                      </span>
                    ))}
                  </div>
                </div>
                <p style={{ ...sans, fontSize: '13px', color: T.grey, margin: '4px 0 0', fontWeight: 300, fontStyle: 'italic', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  "{t.text}"
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
              <button
                type="button"
                onClick={() => {
                  updateTestimonials(
                    testimonials.map((item) => (item.id === t.id ? { ...item, visible: !item.visible } : item))
                  )
                }}
                style={iconBtnStyle}
                title={t.visible ? 'Hide from Portfolio' : 'Show on Portfolio'}
              >
                {t.visible ? <Eye size={14} color={T.emerald} /> : <EyeOff size={14} color={T.grey} />}
              </button>

              <button
                type="button"
                onClick={() => openEditAside(t)}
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
                <Edit3 size={14} /> Edit Recommendation
              </button>

              <button
                type="button"
                onClick={() => deleteTestimonial(t.id)}
                style={{ ...iconBtnStyle, color: T.rose }}
                title="Delete"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ── Slide-Over Aside Panel for Recommendations ───────────────────── */}
      {asideOpen && editingItem && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 100, display: 'flex', justifyContent: 'flex-end' }}>
          {/* Backdrop Blur Overlay */}
          <div
            onClick={closeAside}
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
              width: '500px',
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
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '28px' }}>
              <div>
                <div style={{ ...mono, fontSize: '10px', color: T.brass, letterSpacing: '0.15em' }}>
                  RECOMMENDATION EDITOR
                </div>
                <h2 style={{ ...serif, fontSize: '22px', color: T.ivory, margin: '4px 0 0' }}>
                  {testimonials.some((item) => item.id === editingItem.id) ? 'Edit Recommendation' : 'Create Recommendation'}
                </h2>
              </div>
              <button
                onClick={closeAside}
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

            {/* Form Fields */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', flex: 1 }}>
              <div>
                <label style={{ ...mono, fontSize: '11px', color: T.brass }}>AUTHOR NAME</label>
                <input
                  type="text"
                  value={editingItem.author}
                  onChange={(e) => setEditingItem({ ...editingItem, author: e.target.value })}
                  placeholder="e.g. Mohamad Al-Khatib"
                  style={inputStyle}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ ...mono, fontSize: '11px', color: T.brass }}>ROLE / TITLE</label>
                  <input
                    type="text"
                    value={editingItem.role}
                    onChange={(e) => setEditingItem({ ...editingItem, role: e.target.value })}
                    placeholder="e.g. Product Manager"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={{ ...mono, fontSize: '11px', color: T.brass }}>COMPANY</label>
                  <input
                    type="text"
                    value={editingItem.company}
                    onChange={(e) => setEditingItem({ ...editingItem, company: e.target.value })}
                    placeholder="e.g. Ultrawares"
                    style={inputStyle}
                  />
                </div>
              </div>

              {/* 5-Star Interactive Rating */}
              <div>
                <label style={{ ...mono, fontSize: '11px', color: T.brass, marginBottom: '8px', display: 'block' }}>
                  5-STAR RATING
                </label>
                <div style={{ display: 'flex', gap: '8px', paddingTop: '4px' }}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setEditingItem({ ...editingItem, rating: star })}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: star <= editingItem.rating ? T.brass : T.grey,
                        cursor: 'pointer',
                        padding: 0,
                        fontSize: '24px',
                        textShadow: star <= editingItem.rating ? `0 0 12px ${T.brassGlow}` : 'none',
                        transition: 'transform 0.15s',
                      }}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label style={{ ...mono, fontSize: '11px', color: T.brass }}>RECOMMENDATION TEXT</label>
                <textarea
                  rows={5}
                  value={editingItem.text}
                  onChange={(e) => setEditingItem({ ...editingItem, text: e.target.value })}
                  placeholder="Paste client feedback or recommendation snippet..."
                  style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.6 }}
                />
              </div>

              {/* Avatar Upload */}
              <div>
                <label style={{ ...mono, fontSize: '11px', color: T.brass, marginBottom: '8px', display: 'block' }}>
                  AUTHOR AVATAR (Base64 Upload)
                </label>
                <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                  {editingItem.avatar ? (
                    <img
                      src={editingItem.avatar}
                      alt={editingItem.author}
                      style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: '50%',
                        objectFit: 'cover',
                        border: `1.5px solid ${T.brass}`,
                      }}
                    />
                  ) : (
                    <div
                      style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: '50%',
                        background: `linear-gradient(135deg, ${T.indigo}, ${T.panel})`,
                        border: '1px dashed rgba(245,243,238,0.2)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        ...mono,
                        fontSize: '12px',
                        color: T.brass,
                      }}
                    >
                      No Pic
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
                    <Upload size={14} /> Upload Avatar File
                    <input type="file" accept="image/*" onChange={handleAvatarUpload} style={{ display: 'none' }} />
                  </label>
                </div>
              </div>
            </div>

            {/* Aside Footer Actions */}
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
                onClick={saveTestimonial}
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
                <Check size={16} /> Save Recommendation
              </button>
              <button
                onClick={closeAside}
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

      {/* Skill Groups */}
      <h3 style={{ ...serif, fontSize: '22px', margin: '16px 0 0', color: T.brass, display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Layers size={20} /> Capability Groups & Stack
      </h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '20px' }}>
        {skillGroups.map((g) => (
          <div
            key={g.id}
            style={{
              ...cardGlassStyle,
              padding: '24px',
            }}
          >
            <label style={{ ...mono, fontSize: '11px', color: T.brass }}>GROUP CATEGORY NAME</label>
            <input
              type="text"
              value={g.group}
              onChange={(e) => {
                const val = e.target.value
                updateSkillGroups(
                  skillGroups.map((item) => (item.id === g.id ? { ...item, group: val } : item))
                )
              }}
              style={{ ...inputStyle, marginBottom: '14px' }}
            />

            <label style={{ ...mono, fontSize: '11px', color: T.brass, display: 'block', marginBottom: '6px' }}>
              ITEMS (Comma Separated)
            </label>
            <textarea
              rows={3}
              value={g.items.join(', ')}
              onChange={(e) => {
                const arr = e.target.value.split(',').map((s) => s.trim()).filter(Boolean)
                updateSkillGroups(
                  skillGroups.map((item) => (item.id === g.id ? { ...item, items: arr } : item))
                )
              }}
              style={{ ...inputStyle, resize: 'vertical' }}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
