import React, { useState } from 'react'
import { signInWithEmailAndPassword, auth, isFirebaseConfigured } from '../../firebase'
import { ShieldAlert, RefreshCw, Sparkles, Lock, Mail, Key, AlertTriangle } from 'lucide-react'
import { T, mono, serif, sans, cardGlassStyle, inputStyle } from '../adminStyles'

export default function LoginGate() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [authError, setAuthError] = useState<string | null>(null)
  const [isLoggingIn, setIsLoggingIn] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setAuthError(null)

    if (!isFirebaseConfigured) {
      setAuthError(
        'لم يتم ضبط مفتاح Firebase API بعد. أضف مفاتيح مشروعك في ملف .env ثم أعد المحاولة.'
      )
      return
    }

    setIsLoggingIn(true)
    try {
      await signInWithEmailAndPassword(auth, email, password)
    } catch (err: any) {
      console.error('Firebase Auth Login Error:', err)
      if (err.code === 'auth/api-key-not-valid' || err.message?.includes('api-key-not-valid')) {
        setAuthError(
          'مفتاح Firebase API الحالي غير صالح. أضف مفاتيح مشروعك الصحيحة في ملف .env ثم أعد المحاولة.'
        )
      } else if (err.code === 'auth/invalid-credential' || err.code === 'auth/wrong-password' || err.code === 'auth/user-not-found') {
        setAuthError('البريد الإلكتروني أو كلمة المرور غير صحيحة. تحقق منهما وأعد المحاولة.')
      } else if (err.code === 'auth/too-many-requests') {
        setAuthError('محاولات كثيرة فاشلة. انتظر قليلاً ثم أعد المحاولة.')
      } else {
        setAuthError('تعذّر تسجيل الدخول. تحقق من اتصالك وأعد المحاولة.')
      }
    } finally {
      setIsLoggingIn(false)
    }
  }

  return (
    <div
      style={{
        background: T.voidGradient,
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        color: T.ivory,
        position: 'relative',
        overflow: 'hidden',
        ...sans,
      }}
    >
      {/* Background Radial Blooms */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          top: '20%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '600px',
          height: '600px',
          background: `radial-gradient(circle, ${T.indigoGlow} 0%, transparent 70%)`,
          pointerEvents: 'none',
          opacity: 0.6,
        }}
      />

      <div
        style={{
          ...cardGlassStyle,
          width: '100%',
          maxWidth: '480px',
          padding: '42px 36px',
          position: 'relative',
          zIndex: 10,
          border: `1px solid rgba(212, 169, 78, 0.3)`,
          boxShadow: '0 24px 60px rgba(0,0,0,0.7), 0 0 40px rgba(212,169,78,0.12)',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: 'rgba(212, 169, 78, 0.1)',
              border: `1.5px solid ${T.brass}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 18px',
              color: T.brass,
              boxShadow: `0 0 20px ${T.brassGlow}`,
            }}
          >
            <ShieldAlert size={32} />
          </div>
          <h1
            style={{
              ...serif,
              fontSize: '26px',
              color: T.ivory,
              margin: '0 0 8px',
              fontWeight: 600,
              letterSpacing: '-0.02em',
            }}
          >
            PORTFOLIO CMS ADMIN
          </h1>
          <div
            style={{
              ...mono,
              fontSize: '11px',
              color: T.brass,
              letterSpacing: '0.12em',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
            }}
          >
            <Sparkles size={12} /> SECURED SYSTEM ACCESS
          </div>
        </div>

        {!isFirebaseConfigured && (
          <div
            style={{
              background: 'rgba(245, 158, 11, 0.15)',
              border: '1px solid rgba(245, 158, 11, 0.4)',
              color: '#FCD34D',
              padding: '14px',
              borderRadius: '8px',
              fontSize: '12px',
              marginBottom: '20px',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '10px',
              lineHeight: 1.5,
            }}
          >
            <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <strong>ملاحظة إعداد Firebase:</strong> يمكنك فتح ملف <code style={{ ...mono, background: 'rgba(0,0,0,0.4)', padding: '2px 4px' }}>.env</code> وتحديث مفتاح <code style={{ ...mono }}>VITE_FIREBASE_API_KEY</code> بمفاتيح Firebase الخاصة بك، ثم أعد تحميل الصفحة.
            </div>
          </div>
        )}

        {authError && (
          <div
            style={{
              background: 'rgba(244, 63, 94, 0.15)',
              border: '1px solid rgba(244, 63, 94, 0.4)',
              color: '#FDA4AF',
              padding: '14px',
              borderRadius: '8px',
              fontSize: '12px',
              marginBottom: '24px',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '10px',
              lineHeight: 1.5,
            }}
          >
            <Lock size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>{authError}</div>
          </div>
        )}

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label
              style={{
                ...mono,
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '11px',
                color: T.brass,
                marginBottom: '4px',
                letterSpacing: '0.05em',
              }}
            >
              <Mail size={13} /> EMAIL ADDRESS
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="yazan.alshikh@outlook.com"
              style={inputStyle}
            />
          </div>

          <div>
            <label
              style={{
                ...mono,
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '11px',
                color: T.brass,
                marginBottom: '4px',
                letterSpacing: '0.05em',
              }}
            >
              <Key size={13} /> PASSWORD
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              style={inputStyle}
            />
          </div>

          <button
            type="submit"
            disabled={isLoggingIn}
            style={{
              background: `linear-gradient(135deg, ${T.brass} 0%, #E8C870 100%)`,
              color: '#0A0A0B',
              border: 'none',
              borderRadius: '8px',
              padding: '14px',
              fontSize: '14px',
              fontWeight: 600,
              cursor: 'pointer',
              marginTop: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              boxShadow: `0 8px 20px ${T.brassGlow}`,
            }}
          >
            {isLoggingIn ? (
              <>
                <RefreshCw size={16} className="animate-spin" /> Authenticating...
              </>
            ) : (
              'Sign In to Dashboard'
            )}
          </button>
        </form>


      </div>
    </div>
  )
}
