import { TestimonialItem } from '../types/portfolio'

const T = {
  void: '#0A0A0B',
  panel: '#17171B',
  ivory: '#F5F3EE',
  brass: '#D4A94E',
  indigo: '#6B5CA5',
  grey: '#8A8A90',
}

const mono = { fontFamily: "'JetBrains Mono', monospace" } as const
const serif = { fontFamily: "'Fraunces', serif" } as const
const sans = { fontFamily: "'Inter', sans-serif" } as const

function StarRating({ rating }: { rating: number }) {
  return (
    <div style={{ display: 'flex', gap: '3px', color: T.brass }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span key={star} style={{ fontSize: '14px', opacity: star <= rating ? 1 : 0.25 }}>
          ★
        </span>
      ))}
    </div>
  )
}

export default function Testimonials({ items }: { items: TestimonialItem[] }) {
  const visibleItems = items ? items.filter((t) => t.visible !== false) : []

  if (visibleItems.length === 0) return null

  return (
    <section id="recommendations" className="section-pad" style={{ padding: '80px 28px', maxWidth: '1080px', margin: '0 auto' }}>
      <div style={{ marginBottom: '44px' }}>
        <div style={{ ...mono, fontSize: '10px', color: T.brass, letterSpacing: '0.2em', marginBottom: '10px', opacity: 0.7 }}>
          RECOMMENDATIONS & ENDORSEMENTS
        </div>
        <h2 style={{ ...serif, fontSize: 'clamp(26px, 3vw, 38px)', fontWeight: 600, color: T.ivory, margin: 0, letterSpacing: '-0.02em' }}>
          Client & Team Feedback
        </h2>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '20px',
        }}
      >
        {visibleItems.map((item, idx) => (
          <div
            key={item.id || idx}
            style={{
              background: T.panel,
              border: `1px solid rgba(245,243,238,0.06)`,
              padding: '28px',
              display: 'flex',
              flexDirection: 'column',
              position: 'relative',
              boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
              borderRadius: '2px',
            }}
          >
            {/* Top quote mark accent */}
            <div
              style={{
                ...serif,
                position: 'absolute',
                top: '12px',
                right: '20px',
                fontSize: '48px',
                color: T.brass,
                opacity: 0.15,
                lineHeight: 1,
                userSelect: 'none',
              }}
            >
              “
            </div>

            <div>
              <div style={{ marginBottom: '16px' }}>
                <StarRating rating={item.rating || 5} />
              </div>
              <p
                style={{
                  ...sans,
                  fontSize: '14px',
                  color: T.ivory,
                  lineHeight: 1.7,
                  margin: '0 0 24px',
                  fontWeight: 300,
                  fontStyle: 'italic',
                }}
              >
                "{item.text}"
              </p>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                paddingTop: '16px',
                borderTop: `1px solid rgba(245,243,238,0.06)`,
              }}
            >
              {item.avatar ? (
                <img
                  src={item.avatar}
                  alt={item.author}
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: `1px solid ${T.brass}`,
                  }}
                />
              ) : (
                <div
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '50%',
                    background: `linear-gradient(135deg, ${T.indigo}, ${T.panel})`,
                    border: `1px solid rgba(212,169,78,0.4)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    ...mono,
                    fontSize: '14px',
                    fontWeight: 600,
                    color: T.brass,
                  }}
                >
                  {item.author ? item.author.charAt(0).toUpperCase() : 'Y'}
                </div>
              )}
              <div>
                <div style={{ ...serif, fontSize: '15px', fontWeight: 600, color: T.ivory }}>
                  {item.author}
                </div>
                <div style={{ ...mono, fontSize: '11px', color: T.grey, opacity: 0.8 }}>
                  {item.role} {item.company ? `• ${item.company}` : ''}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
