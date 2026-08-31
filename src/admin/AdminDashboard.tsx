import React, { useState, useEffect } from 'react'
import { User, signOut, auth, COLLECTION_NAME, DOCUMENT_NAME } from '../firebase'
import { PortfolioData } from '../types/portfolio'
import {
  UserCheck,
  Briefcase,
  Layers,
  Award,
  Database,
  LogOut,
  RefreshCw,
  Save,
  CheckCircle2,
  Globe,
  Sparkles,
  Zap,
} from 'lucide-react'
import { T, mono, sans } from './adminStyles'
import LoginGate from './components/LoginGate'
import TabProfileHero from './components/TabProfileHero'
import TabProjects from './components/TabProjects'
import TabExperience from './components/TabExperience'
import TabSkillsTestimonials from './components/TabSkillsTestimonials'
import TabSystemSync from './components/TabSystemSync'

interface AdminDashboardProps {
  data: PortfolioData
  onSave: (newData: PortfolioData) => Promise<boolean>
  onReset: () => Promise<void>
  isLiveSynced: boolean
  isSaving: boolean
  lastSyncTime: string | null
  syncError: string | null
  onCloseAdmin: () => void
}

export default function AdminDashboard({
  data: initialData,
  onSave,
  onReset,
  isLiveSynced,
  isSaving,
  lastSyncTime,
  syncError,
  onCloseAdmin,
}: AdminDashboardProps) {
  // ── Auth & State ─────────────────────────────────────────────────────────
  const [currentUser, setCurrentUser] = useState<User | null>(auth.currentUser)
  const [isDemoAdmin, setIsDemoAdmin] = useState<boolean>(
    () => localStorage.getItem('yazan_cms_demo_admin') === 'true'
  )
  const [formState, setFormState] = useState<PortfolioData>(initialData)
  const [activeTab, setActiveTab] = useState<
    'profile' | 'projects' | 'experience' | 'skills' | 'system'
  >('profile')
  const [saveSuccessMsg, setSaveSuccessMsg] = useState<string | null>(null)

  useEffect(() => {
    setFormState(initialData)
  }, [initialData])

  useEffect(() => {
    const unsub = auth.onAuthStateChanged((user) => {
      setCurrentUser(user)
    })
    return () => unsub()
  }, [])

  const handleBypassOrDemo = () => {
    setIsDemoAdmin(true)
    localStorage.setItem('yazan_cms_demo_admin', 'true')
  }

  const handleLogout = async () => {
    await signOut(auth)
    setIsDemoAdmin(false)
    localStorage.removeItem('yazan_cms_demo_admin')
  }

  const handleSave = async () => {
    const success = await onSave(formState)
    if (success) {
      setSaveSuccessMsg('Changes saved and synced successfully!')
      setTimeout(() => setSaveSuccessMsg(null), 4000)
    }
  }

  // ── Unauthenticated Gate ──────────────────────────────────────────────────
  if (!currentUser && !isDemoAdmin) {
    return <LoginGate onBypassOrDemo={handleBypassOrDemo} />
  }

  // ── Main Shell ───────────────────────────────────────────────────────────
  return (
    <div
      style={{
        background: T.voidGradient,
        minHeight: '100vh',
        color: T.ivory,
        display: 'flex',
        flexDirection: 'column',
        ...sans,
      }}
    >
      {/* ── High-Tech Top Bar ──────────────────────────────────────────────── */}
      <header
        style={{
          background: 'rgba(21, 21, 26, 0.85)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderBottom: '1px solid rgba(245, 243, 238, 0.08)',
          padding: '14px 28px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'sticky',
          top: 0,
          zIndex: 50,
          boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span
              style={{
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                background: isLiveSynced ? T.emerald : T.brass,
                boxShadow: isLiveSynced
                  ? `0 0 10px ${T.emerald}`
                  : `0 0 10px ${T.brass}`,
                display: 'inline-block',
              }}
            />
            <span style={{ ...mono, fontSize: '13px', fontWeight: 700, color: T.ivory, letterSpacing: '0.05em' }}>
              YAZAN ALSHIKH — CMS DASHBOARD
            </span>
          </div>

          <span
            style={{
              ...mono,
              fontSize: '10px',
              padding: '3px 10px',
              borderRadius: '16px',
              background: isLiveSynced
                ? 'rgba(16, 185, 129, 0.15)'
                : 'rgba(212, 169, 78, 0.15)',
              color: isLiveSynced ? T.emerald : T.brass,
              border: `1px solid ${isLiveSynced ? T.emerald : T.brass}`,
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <Zap size={12} />
            {isLiveSynced ? 'LIVE FIRESTORE SYNCED' : 'LOCAL FALLBACK ACTIVE'}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          {saveSuccessMsg && (
            <span
              style={{
                ...mono,
                fontSize: '11px',
                color: T.emerald,
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <CheckCircle2 size={15} /> {saveSuccessMsg}
            </span>
          )}

          <button
            onClick={handleSave}
            disabled={isSaving}
            style={{
              background: `linear-gradient(135deg, ${T.brass} 0%, #E8C870 100%)`,
              color: '#0A0A0B',
              border: 'none',
              borderRadius: '8px',
              padding: '9px 20px',
              fontSize: '12px',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              ...mono,
              boxShadow: `0 4px 14px ${T.brassGlow}`,
              transition: 'all 0.2s',
            }}
          >
            {isSaving ? (
              <RefreshCw size={14} className="animate-spin" />
            ) : (
              <Save size={14} />
            )}
            Save & Sync Cloud
          </button>

          <button
            onClick={onCloseAdmin}
            style={{
              background: 'rgba(245, 243, 238, 0.05)',
              border: '1px solid rgba(245, 243, 238, 0.15)',
              color: T.ivory,
              borderRadius: '8px',
              padding: '9px 16px',
              fontSize: '12px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              ...mono,
            }}
          >
            <Globe size={14} /> View Portfolio
          </button>

          <button
            onClick={handleLogout}
            title="Sign Out"
            style={{
              background: 'rgba(244, 63, 94, 0.12)',
              border: '1px solid rgba(244, 63, 94, 0.35)',
              color: T.rose,
              borderRadius: '8px',
              padding: '9px 12px',
              cursor: 'pointer',
            }}
          >
            <LogOut size={14} />
          </button>
        </div>
      </header>

      {/* ── Main Workspace ────────────────────────────────────────────────── */}
      <div style={{ display: 'flex', flex: 1 }}>
        {/* Sidebar Navigation */}
        <aside
          style={{
            width: '280px',
            background: 'rgba(21, 21, 26, 0.65)',
            borderRight: '1px solid rgba(245, 243, 238, 0.08)',
            padding: '28px 18px',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            flexShrink: 0,
          }}
        >
          <div
            style={{
              ...mono,
              fontSize: '10px',
              color: T.brass,
              letterSpacing: '0.15em',
              marginBottom: '10px',
              paddingLeft: '8px',
            }}
          >
            CMS MODULES
          </div>

          {[
            { id: 'profile', label: 'Profile & Hero', icon: <UserCheck size={18} />, badge: null },
            { id: 'projects', label: 'Projects CMS', icon: <Briefcase size={18} />, badge: formState.projects.length },
            { id: 'experience', label: 'Experience & Edu', icon: <Award size={18} />, badge: formState.experiences.length },
            { id: 'skills', label: 'Skills & Endorsements', icon: <Layers size={18} />, badge: formState.testimonials.length },
            { id: 'system', label: 'System & Sync', icon: <Database size={18} />, badge: 'LIVE' },
          ].map((item) => {
            const isActive = activeTab === item.id
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '13px 16px',
                  borderRadius: '10px',
                  border: isActive
                    ? `1px solid ${T.brass}`
                    : '1px solid transparent',
                  background: isActive
                    ? `linear-gradient(90deg, ${T.brassGlow} 0%, transparent 100%)`
                    : 'transparent',
                  color: isActive ? T.brass : T.grey,
                  fontSize: '13px',
                  fontWeight: isActive ? 600 : 400,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  boxShadow: isActive ? `0 4px 14px ${T.brassGlow}` : 'none',
                }}
              >
                {item.icon}
                <span style={{ flex: 1, textAlign: 'left' }}>{item.label}</span>
                {item.badge !== null && (
                  <span
                    style={{
                      ...mono,
                      fontSize: '10px',
                      background: isActive ? T.brass : 'rgba(255,255,255,0.06)',
                      color: isActive ? '#0A0A0B' : T.grey,
                      padding: '2px 7px',
                      borderRadius: '10px',
                      fontWeight: 600,
                    }}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            )
          })}

          <div
            style={{
              marginTop: 'auto',
              padding: '16px',
              borderRadius: '10px',
              background: 'rgba(0,0,0,0.3)',
              border: '1px solid rgba(245, 243, 238, 0.06)',
              ...mono,
              fontSize: '10px',
              color: T.grey,
            }}
          >
            <div style={{ color: T.brass, fontWeight: 600, marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Sparkles size={12} /> FIRESTORE DATABASE
            </div>
            <div>Collection: [{COLLECTION_NAME}]</div>
            <div>Doc: [{DOCUMENT_NAME}]</div>
            <div style={{ marginTop: '8px', opacity: 0.7 }}>
              Last Sync: {lastSyncTime || 'Now'}
            </div>
          </div>
        </aside>

        {/* Content Workspace */}
        <main
          style={{
            flex: 1,
            padding: '36px 48px',
            overflowY: 'auto',
            background: 'transparent',
          }}
        >
          {activeTab === 'profile' && (
            <TabProfileHero formState={formState} onChange={setFormState} />
          )}

          {activeTab === 'projects' && (
            <TabProjects formState={formState} onChange={setFormState} />
          )}

          {activeTab === 'experience' && (
            <TabExperience formState={formState} onChange={setFormState} />
          )}

          {activeTab === 'skills' && (
            <TabSkillsTestimonials
              formState={formState}
              onChange={setFormState}
            />
          )}

          {activeTab === 'system' && (
            <TabSystemSync
              formState={formState}
              onChange={setFormState}
              onSave={handleSave}
              onReset={onReset}
              isLiveSynced={isLiveSynced}
              isSaving={isSaving}
              lastSyncTime={lastSyncTime}
              syncError={syncError}
            />
          )}
        </main>
      </div>
    </div>
  )
}
