export default function Marquee() {
  const text = 'JIRO YAP · ADAMSON UNIVERSITY · SYSTEM DEVELOPMENT · CYBERSECURITY · PROJECT MANAGEMENT · '
  const repeated = text.repeat(6)

  return (
    <div
      className="relative overflow-hidden py-4"
      style={{ background: '#C41E3A' }}
      aria-hidden="true"
    >
      <div className="marquee-track">
        <span
          className="whitespace-nowrap pr-0"
          style={{
            fontSize: '11px',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#F5F0EB',
            fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif",
            fontWeight: 500,
          }}
        >
          {repeated}
          {repeated}
        </span>
      </div>
    </div>
  )
}
