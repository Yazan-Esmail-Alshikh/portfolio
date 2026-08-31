import React from 'react'
import { PortfolioData } from '../../types/portfolio'
import { COLLECTION_NAME, DOCUMENT_NAME } from '../../firebase'
import { RefreshCw, Download, Upload, AlertTriangle, Database } from 'lucide-react'
import { T, mono, serif, cardGlassStyle } from '../adminStyles'

interface TabSystemSyncProps {
  formState: PortfolioData
  onChange: (d: PortfolioData) => void
  onSave: () => Promise<void>
  onReset: () => Promise<void>
  isLiveSynced: boolean
  isSaving: boolean
  lastSyncTime: string | null
  syncError: string | null
}

export default function TabSystemSync({
  formState,
  onChange,
  onSave,
  onReset,
  isLiveSynced,
  isSaving,
  lastSyncTime,
  syncError,
}: TabSystemSyncProps) {

  const handleExportJson = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(formState, null, 2))
    const downloadAnchor = document.createElement('a')
    downloadAnchor.setAttribute('href', dataStr)
    downloadAnchor.setAttribute('download', `portfolio_backup_${Date.now()}.json`)
    document.body.appendChild(downloadAnchor)
    downloadAnchor.click()
    downloadAnchor.remove()
  }

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader()
      reader.onload = (event) => {
        try {
          const parsed = JSON.parse(event.target?.result as string)
          onChange(parsed)
          alert('JSON dataset imported successfully!')
        } catch (err: any) {
          alert('Invalid JSON file format: ' + err.message)
        }
      }
      reader.readAsText(e.target.files[0])
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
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
          MODULE 05 / SYSTEM DIAGNOSTICS & CLOUD SYNC
        </div>
        <h2 style={{ ...serif, fontSize: '28px', margin: 0, color: T.ivory, letterSpacing: '-0.02em' }}>
          System Diagnostics & Data Sync
        </h2>
      </div>

      {/* Diagnostics Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
        <div
          style={{
            ...cardGlassStyle,
            border: `1.5px solid ${isLiveSynced ? T.emerald : T.brass}`,
            padding: '24px',
            boxShadow: isLiveSynced ? `0 8px 24px ${T.emeraldGlow}` : `0 8px 24px ${T.brassGlow}`,
          }}
        >
          <div style={{ ...mono, fontSize: '10px', color: T.grey, marginBottom: '8px', letterSpacing: '0.1em' }}>
            FIREBASE REALTIME SNAPSHOT STATUS
          </div>
          <div
            style={{
              fontSize: '18px',
              fontWeight: 600,
              color: isLiveSynced ? T.emerald : T.brass,
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <span
              style={{
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                background: isLiveSynced ? T.emerald : T.brass,
                boxShadow: isLiveSynced ? `0 0 10px ${T.emerald}` : `0 0 10px ${T.brass}`,
              }}
            />
            {isLiveSynced ? 'Firestore Stream Active (Live)' : 'Local Storage Fallback (Offline)'}
          </div>
          <div style={{ ...mono, fontSize: '11px', color: T.grey, marginTop: '12px' }}>
            Last Sync Timestamp: {lastSyncTime || 'Now'}
          </div>
        </div>

        <div
          style={{
            ...cardGlassStyle,
            padding: '24px',
          }}
        >
          <div style={{ ...mono, fontSize: '10px', color: T.grey, marginBottom: '8px', letterSpacing: '0.1em' }}>
            FIRESTORE TARGET PATH
          </div>
          <div style={{ ...mono, fontSize: '15px', color: T.brass, fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Database size={16} /> Collection: [{COLLECTION_NAME}]
          </div>
          <div style={{ ...mono, fontSize: '13px', color: T.ivory, marginTop: '6px' }}>
            Document: [{DOCUMENT_NAME}]
          </div>
        </div>
      </div>

      {syncError && (
        <div
          style={{
            background: 'rgba(244, 63, 94, 0.15)',
            border: '1px solid rgba(244, 63, 94, 0.4)',
            color: '#FDA4AF',
            padding: '16px',
            borderRadius: '10px',
            fontSize: '13px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          <AlertTriangle size={18} />
          <span>Diagnostic Note: {syncError}</span>
        </div>
      )}

      {/* Action Controls */}
      <div
        style={{
          ...cardGlassStyle,
          padding: '28px',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '16px',
          alignItems: 'center',
        }}
      >
        <button
          onClick={onSave}
          disabled={isSaving}
          style={{
            background: `linear-gradient(135deg, ${T.brass} 0%, #E8C870 100%)`,
            color: '#0A0A0B',
            border: 'none',
            borderRadius: '8px',
            padding: '14px 28px',
            fontSize: '13px',
            fontWeight: 600,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            ...mono,
            boxShadow: `0 8px 20px ${T.brassGlow}`,
          }}
        >
          <RefreshCw size={16} className={isSaving ? 'animate-spin' : ''} />
          Push Collection Now
        </button>

        <button
          onClick={handleExportJson}
          style={{
            background: 'rgba(107, 92, 165, 0.25)',
            border: `1px solid ${T.indigo}`,
            color: T.ivory,
            borderRadius: '8px',
            padding: '14px 24px',
            fontSize: '13px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            ...mono,
            boxShadow: `0 4px 14px ${T.indigoGlow}`,
          }}
        >
          <Download size={16} /> Export JSON Backup
        </button>

        <label
          style={{
            background: 'rgba(245, 243, 238, 0.08)',
            border: '1px solid rgba(245, 243, 238, 0.2)',
            color: T.ivory,
            borderRadius: '8px',
            padding: '14px 24px',
            fontSize: '13px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            ...mono,
          }}
        >
          <Upload size={16} /> Import JSON Dataset
          <input
            type="file"
            accept=".json"
            onChange={handleImportJson}
            style={{ display: 'none' }}
          />
        </label>

        <button
          onClick={() => {
            if (confirm('Are you sure you want to revert all content to initial defaults?')) {
              onReset()
            }
          }}
          style={{
            background: 'rgba(244, 63, 94, 0.1)',
            border: '1px solid rgba(244, 63, 94, 0.3)',
            color: T.rose,
            borderRadius: '8px',
            padding: '14px 24px',
            fontSize: '13px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            marginLeft: 'auto',
            ...mono,
          }}
        >
          <RefreshCw size={16} /> Reset to Default
        </button>
      </div>
    </div>
  )
}
