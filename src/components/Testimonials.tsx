import { Star } from 'lucide-react'
import { TestimonialItem } from '../types/portfolio'

const T = {
  void: '#0C0B09',
  panel: '#181613',
  ivory: '#F2EEE6',
  brass: '#D4A94E',
  brassDim: '#7A6235',
  grey: '#9A958C',
}

const mono = { fontFamily: "'JetBrains Mono', monospace" } as const
const serif = { fontFamily: "'Fraunces', serif" } as const
const sans = { fontFamily: "'Inter', sans-serif" } as const

function StarRating({ rating }: { rating: number }) {
  return (
    <div role="img" aria-label={`Rated ${rating} out of 5`} style={{ display: 'flex', gap: '3px', color: T.brass }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star key={star} size={14} aria-hidden fill={star <= rating ? 'currentColor' : 'none'} style={{ opacity: star <= rating ? 1 : 0.35 }} />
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
        <div style={{ ...mono, fontSize: '11px', color: T.brass, letterSpacing: '0.2em', marginBottom: '10px' }}>
          RECOMMENDATIONS & ENDORSEMENTS
        </div>
        <h2 style={{ ...serif, fontSize: 'clamp(26px, 3vw, 38px)', fontWeight: 600, color: T.ivory, margin: 0, letterSpacing: '-0.02em' }}>
          Client & team feedback
        </h2>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(320px, 100%), 1fr))',
          gap: '20px',
        }}
      >
        {visibleItems.map((item, idx) => (
          <div
            key={item.id || idx}
            style={{
              background: T.panel,
              border: `1px solid rgba(242,238,230,0.06)`,
              padding: '28px',
              display: 'flex',
              flexDirection: 'column',
              position: 'relative',
            }}
          >
            {/* Top quote mark accent */}
            <div
              aria-hidden
              style={{
                ...serif,
                position: 'absolute',
                top: '12px',
                right: '20px',
                fontSize: '64px',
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
              <blockquote
                style={{
                  ...serif,
                  fontSize: '17px',
                  color: T.ivory,
                  lineHeight: 1.6,
                  margin: '0 0 24px',
                  fontWeight: 400,
                  fontStyle: 'italic',
                }}
              >
                {item.text}
              </blockquote>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                paddingTop: '16px',
                borderTop: `1px solid rgba(242,238,230,0.06)`,
              }}
            >
              {item.avatar ? (
                <img
                  src={item.avatar}
                  alt=""
                  loading="lazy"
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
                    background: `linear-gradient(135deg, ${T.brassDim}, ${T.panel})`,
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
                <div style={{ ...mono, fontSize: '12px', color: T.grey }}>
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
