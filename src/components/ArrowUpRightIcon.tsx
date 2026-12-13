interface ArrowUpRightIconProps {
  size?: string
}

/** Crisp inline SVG replacement for `↗` so mobile OS font fallback never renders it as an emoji. */
export default function ArrowUpRightIcon({ size = '1em' }: ArrowUpRightIconProps) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: 'block', flexShrink: 0 }}
    >
      <path
        d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  )
}
