import React from 'react'
import { PortfolioData } from '../../types/portfolio'
import { fileToBase64 } from '../../firebase'
import { Upload, Sparkles, User, Briefcase, Mail, Phone, FileText, Activity } from 'lucide-react'
import { T, mono, serif, sans, cardGlassStyle, inputStyle } from '../adminStyles'

interface TabProfileHeroProps {
  formState: PortfolioData
  onChange: (d: PortfolioData) => void
}

export default function TabProfileHero({ formState, onChange }: TabProfileHeroProps) {
  const { hero } = formState

  const updateHero = (fields: Partial<typeof hero>) => {
    onChange({
      ...formState,
      hero: { ...hero, ...fields },
    })
  }

  const handleCvUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      const base64 = await fileToBase64(file)
      updateHero({ cvUrl: base64 })
    }
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '32px' }}>
      {/* Form Column */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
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
            MODULE 01 / IDENTITY
          </div>
          <h2 style={{ ...serif, fontSize: '28px', margin: 0, color: T.ivory, letterSpacing: '-0.02em' }}>
            Profile & Hero Details
          </h2>
        </div>

        {/* Primary Details Card */}
        <div style={{ ...cardGlassStyle, padding: '28px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div>
              <label style={{ ...mono, fontSize: '11px', color: T.brass, display: 'flex', alignItems: 'center', gap: '6px' }}>
                <User size={13} /> FULL NAME
              </label>
              <input
                type="text"
                value={hero.name}
                onChange={(e) => updateHero({ name: e.target.value })}
                style={inputStyle}
              />
            </div>
            <div>
              <label style={{ ...mono, fontSize: '11px', color: T.brass, display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Briefcase size={13} /> JOB TITLE
              </label>
              <input
                type="text"
                value={hero.title}
                onChange={(e) => updateHero({ title: e.target.value })}
                style={inputStyle}
              />
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 160px',
              gap: '20px',
              alignItems: 'center',
              background: 'rgba(0,0,0,0.25)',
              padding: '16px',
              borderRadius: '8px',
              border: '1px solid rgba(245,243,238,0.05)',
            }}
          >
            <div>
              <label style={{ ...mono, fontSize: '11px', color: T.brass }}>LIVE STATUS TEXT</label>
              <input
                type="text"
                value={hero.statusText}
                onChange={(e) => updateHero({ statusText: e.target.value })}
                style={inputStyle}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
              <label style={{ ...mono, fontSize: '10px', color: T.grey }}>Available for Work</label>
              <label style={{ position: 'relative', display: 'inline-block', width: '48px', height: '24px', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={hero.availableForWork}
                  onChange={(e) => updateHero({ availableForWork: e.target.checked })}
                  style={{ opacity: 0, width: 0, height: 0 }}
                />
                <span
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: hero.availableForWork ? T.brass : T.greyDark,
                    transition: '0.3s',
                    borderRadius: '24px',
                    boxShadow: hero.availableForWork ? `0 0 12px ${T.brassGlow}` : 'none',
                  }}
                />
                <span
                  style={{
                    position: 'absolute',
                    content: '""',
                    height: '18px',
                    width: '18px',
                    left: hero.availableForWork ? '26px' : '3px',
                    bottom: '3px',
                    backgroundColor: '#0A0A0B',
                    transition: '0.3s',
                    borderRadius: '50%',
                  }}
                />
              </label>
            </div>
          </div>

          <div>
            <label style={{ ...mono, fontSize: '11px', color: T.brass }}>HERO HEADLINE (MAIN TITLE)</label>
            <input
              type="text"
              value={hero.heroTitle}
              onChange={(e) => updateHero({ heroTitle: e.target.value })}
              style={inputStyle}
            />
          </div>

          <div>
            <label style={{ ...mono, fontSize: '11px', color: T.brass }}>BIO & SUMMARY</label>
            <textarea
              rows={4}
              value={hero.heroBio}
              onChange={(e) => updateHero({ heroBio: e.target.value })}
              style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.6 }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div>
              <label style={{ ...mono, fontSize: '11px', color: T.brass, display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Mail size={13} /> EMAIL ADDRESS
              </label>
              <input
                type="email"
                value={hero.email}
                onChange={(e) => updateHero({ email: e.target.value })}
                style={inputStyle}
              />
            </div>
            <div>
              <label style={{ ...mono, fontSize: '11px', color: T.brass, display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Phone size={13} /> PHONE NUMBER
              </label>
              <input
                type="text"
                value={hero.phone}
                onChange={(e) => updateHero({ phone: e.target.value })}
                style={inputStyle}
              />
            </div>
          </div>

          <div>
            <label style={{ ...mono, fontSize: '11px', color: T.brass, marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <FileText size={13} /> CV FILE / BASE64 DATA URL
            </label>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input
                type="text"
                value={hero.cvUrl}
                onChange={(e) => updateHero({ cvUrl: e.target.value })}
                placeholder="Yazan-Alshikh-CV.pdf"
                style={{ ...inputStyle, flex: 1 }}
              />
              <label
                style={{
                  background: 'rgba(212, 169, 78, 0.15)',
                  border: `1px solid ${T.brass}`,
                  color: T.brass,
                  padding: '12px 18px',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  ...mono,
                  boxShadow: `0 4px 14px ${T.brassGlow}`,
                }}
              >
                <Upload size={14} /> Upload CV
                <input type="file" onChange={handleCvUpload} style={{ display: 'none' }} />
              </label>
            </div>
          </div>
        </div>

        {/* VU Signal Meter Faders */}
        <div>
          <h3 style={{ ...serif, fontSize: '20px', margin: '0 0 16px', color: T.brass, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Activity size={18} /> Signal Monitor / VU Level Stats
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '14px' }}>
            {hero.meterStats.map((stat, i) => (
              <div
                key={i}
                style={{
                  ...cardGlassStyle,
                  padding: '16px',
                  border: '1px solid rgba(245,243,238,0.08)',
                }}
              >
                <div style={{ ...mono, fontSize: '10px', color: T.brass, marginBottom: '8px', opacity: 0.8 }}>
                  CHANNEL {i + 1}
                </div>
                <label style={{ ...mono, fontSize: '9px', color: T.grey }}>STAT VALUE</label>
                <input
                  type="text"
                  value={stat.value}
                  onChange={(e) => {
                    const newStats = [...hero.meterStats]
                    newStats[i].value = e.target.value
                    updateHero({ meterStats: newStats })
                  }}
                  placeholder="e.g. 4+"
                  style={{ ...inputStyle, marginBottom: '8px', padding: '8px 10px', fontSize: '12px' }}
                />
                <label style={{ ...mono, fontSize: '9px', color: T.grey }}>LABEL</label>
                <input
                  type="text"
                  value={stat.label}
                  onChange={(e) => {
                    const newStats = [...hero.meterStats]
                    newStats[i].label = e.target.value
                    updateHero({ meterStats: newStats })
                  }}
                  placeholder="e.g. YRS EXP"
                  style={{ ...inputStyle, padding: '8px 10px', fontSize: '11px' }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Live Hero Device Mockup / Preview */}
      <div>
        <div style={{ position: 'sticky', top: '90px' }}>
          <div
            style={{
              ...mono,
              fontSize: '11px',
              color: T.brass,
              marginBottom: '14px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              letterSpacing: '0.1em',
            }}
          >
            <Sparkles size={14} /> LIVE HERO INTERACTIVE PREVIEW
          </div>

          <div
            style={{
              ...cardGlassStyle,
              border: `1.5px solid ${T.brass}`,
              padding: '28px',
              boxShadow: `0 20px 50px rgba(0,0,0,0.6), 0 0 30px ${T.brassGlow}`,
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Background Indigo Glow */}
            <div
              aria-hidden
              style={{
                position: 'absolute',
                top: '-20%',
                right: '-20%',
                width: '260px',
                height: '260px',
                borderRadius: '50%',
                background: `radial-gradient(circle, ${T.indigoGlow} 0%, transparent 70%)`,
                pointerEvents: 'none',
              }}
            />

            {hero.availableForWork !== false && (
              <div
                style={{
                  ...mono,
                  fontSize: '10px',
                  color: T.brass,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '16px',
                }}
              >
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: T.brass,
                    boxShadow: `0 0 8px ${T.brass}`,
                    display: 'inline-block',
                  }}
                />
                {hero.statusText || 'LIVE — AVAILABLE FOR ROLES'}
              </div>
            )}

            <h3
              style={{
                ...serif,
                fontSize: '22px',
                color: T.ivory,
                lineHeight: 1.25,
                margin: '0 0 16px',
                fontWeight: 600,
              }}
            >
              {hero.heroTitle || 'Code that aligns with business goals.'}
            </h3>

            <p
              style={{
                ...sans,
                fontSize: '13px',
                color: T.grey,
                lineHeight: 1.65,
                margin: '0 0 24px',
                fontWeight: 300,
              }}
            >
              {hero.heroBio}
            </p>

            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '24px' }}>
              <span
                style={{
                  ...mono,
                  fontSize: '11px',
                  background: T.brass,
                  color: '#0A0A0B',
                  padding: '8px 16px',
                  fontWeight: 600,
                  borderRadius: '4px',
                }}
              >
                Email Yazan
              </span>
              <span
                style={{
                  ...mono,
                  fontSize: '11px',
                  border: '1px solid rgba(245,243,238,0.2)',
                  color: T.ivory,
                  padding: '8px 16px',
                  borderRadius: '4px',
                }}
              >
                {hero.phone}
              </span>
            </div>

            {/* Meter Bar Mini Visualization */}
            <div style={{ paddingTop: '16px', borderTop: '1px solid rgba(245,243,238,0.08)' }}>
              <div style={{ ...mono, fontSize: '9px', color: T.grey, marginBottom: '10px', opacity: 0.7 }}>
                SIGNAL MONITOR PREVIEW
              </div>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-end', height: '60px' }}>
                {hero.meterStats.map((st, idx) => (
                  <div key={idx} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                    <span style={{ ...mono, fontSize: '9px', color: T.brass }}>{st.value}</span>
                    <div style={{ width: '100%', height: '36px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px', position: 'relative' }}>
                      <div
                        style={{
                          position: 'absolute',
                          bottom: 0,
                          left: 0,
                          right: 0,
                          height: `${st.height || 60}%`,
                          background: `linear-gradient(to top, ${T.brass}, #E8C870)`,
                          borderRadius: '2px',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
