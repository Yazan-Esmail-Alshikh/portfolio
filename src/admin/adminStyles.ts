import React from 'react'

export const T = {
  void: '#08080A',
  voidGradient: 'linear-gradient(135deg, #08080A 0%, #0E0E14 50%, #08080A 100%)',
  panel: 'rgba(23, 23, 28, 0.75)',
  panelSolid: '#15151A',
  panelHover: 'rgba(32, 32, 40, 0.85)',
  ivory: '#F5F3EE',
  brass: '#D4A94E',
  brassGlow: 'rgba(212, 169, 78, 0.3)',
  indigo: '#6B5CA5',
  indigoGlow: 'rgba(107, 92, 165, 0.3)',
  grey: '#8A8A90',
  greyDark: '#33333A',
  emerald: '#10B981',
  emeraldGlow: 'rgba(16, 185, 129, 0.3)',
  rose: '#F43F5E',
  sapphire: '#3B82F6',
  amber: '#F59E0B',
}

export const mono = { fontFamily: "'JetBrains Mono', monospace" } as const
export const serif = { fontFamily: "'Fraunces', serif" } as const
export const sans = { fontFamily: "'Inter', sans-serif" } as const

export const cardGlassStyle: React.CSSProperties = {
  background: T.panel,
  backdropFilter: 'blur(16px)',
  WebkitBackdropFilter: 'blur(16px)',
  border: '1px solid rgba(245, 243, 238, 0.08)',
  borderRadius: '12px',
  boxShadow: '0 12px 32px rgba(0, 0, 0, 0.45)',
  transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
}

export const inputStyle: React.CSSProperties = {
  width: '100%',
  background: 'rgba(10, 10, 14, 0.85)',
  border: '1px solid rgba(245, 243, 238, 0.12)',
  borderRadius: '8px',
  padding: '12px 14px',
  color: T.ivory,
  fontSize: '13px',
  outline: 'none',
  marginTop: '6px',
  transition: 'all 0.2s ease',
  boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.4)',
}

export const iconBtnStyle: React.CSSProperties = {
  background: 'rgba(245, 243, 238, 0.04)',
  border: '1px solid rgba(245, 243, 238, 0.12)',
  color: T.ivory,
  borderRadius: '8px',
  padding: '8px 12px',
  cursor: 'pointer',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  transition: 'all 0.18s ease',
}
