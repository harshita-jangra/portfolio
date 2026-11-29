import { Cpu } from 'lucide-react'

/**
 * Clean monochrome vector logos (Simple Icons inspired) for each confirmed skill.
 * Falls back cleanly to a Lucide Cpu icon for unknown names.
 */
export function SkillIcon({ name, className = 'h-5 w-5' }) {
  switch (name) {
    case 'C++':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M12 2.5L20.5 7.4V16.6L12 21.5L3.5 16.6V7.4L12 2.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M12.2 9.2A3.6 3.6 0 1 0 12.2 14.8"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M13.8 12H16.4M15.1 10.7V13.3M17.4 12H19.4M18.4 11V13"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      )

    case 'C':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M12 2.5L20.5 7.4V16.6L12 21.5L3.5 16.6V7.4L12 2.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M15.4 9.1A4.2 4.2 0 1 0 15.4 14.9"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      )

    case 'Python':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M12 3C9.2 3 9 4.3 9 5.9V8H14V9.2H6.6C4.8 9.2 3.5 10.4 3.5 12.6C3.5 14.7 4.6 15.8 6.4 15.8H8.2V13.6C8.2 11.7 9.6 10.4 11.6 10.4H14.5C15.9 10.4 17 9.4 17 7.9V5.8C17 4.2 15.5 3 12 3Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M12 21C14.8 21 15 19.7 15 18.1V16H10V14.8H17.4C19.2 14.8 20.5 13.6 20.5 11.4C20.5 9.3 19.4 8.2 17.6 8.2H15.8V10.4C15.8 12.3 14.4 13.6 12.4 13.6H9.5C8.1 13.6 7 14.6 7 16.1V18.2C7 19.8 8.5 21 12 21Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="10.7" cy="5.7" r="0.9" fill="currentColor" />
          <circle cx="13.3" cy="18.3" r="0.9" fill="currentColor" />
        </svg>
      )

    case 'JavaScript':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <rect
            x="3.5"
            y="3.5"
            width="17"
            height="17"
            rx="3.2"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M10.5 10.5V15.3C10.5 16.3 9.9 16.9 9 16.9C8.3 16.9 7.8 16.5 7.5 16"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M16.5 11.1C16 10.6 15.3 10.4 14.6 10.6C13.8 10.8 13.4 11.5 13.6 12.2C13.8 12.9 14.7 13.1 15.5 13.4C16.3 13.7 16.8 14.3 16.7 15.2C16.6 16.2 15.7 16.8 14.6 16.8C13.8 16.8 13.2 16.5 12.7 15.9"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      )

    case 'HTML':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M4.5 3.5H19.5L18.1 18.2L12 20.5L5.9 18.2L4.5 3.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M15.4 7.8H8.7L9 11.5H14.8L14.3 15.1L12 15.9L9.7 15.1L9.5 13.6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )

    case 'CSS':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M4.5 3.5H19.5L18.1 18.2L12 20.5L5.9 18.2L4.5 3.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 7.8H15.5L11.8 11.2H15L14.4 15.1L12 15.9L9.6 15.1L9.4 13.8"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )

    case 'React':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <circle cx="12" cy="12" r="1.8" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="currentColor" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(60 12 12)"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(120 12 12)"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      )

    case 'Tailwind CSS':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M12 6.5C9.4 6.5 7.8 7.8 7.2 10.4C8.1 9.1 9.2 8.6 10.5 8.9C11.2 9.1 11.7 9.6 12.3 10.2C13.2 11.1 14.3 12 16.8 12C19.4 12 21 10.7 21.6 8.1C20.7 9.4 19.6 9.9 18.3 9.6C17.6 9.4 17.1 8.9 16.5 8.3C15.6 7.4 14.5 6.5 12 6.5ZM7.2 12C4.6 12 3 13.3 2.4 15.9C3.3 14.6 4.4 14.1 5.7 14.4C6.4 14.6 6.9 15.1 7.5 15.7C8.4 16.6 9.5 17.5 12 17.5C14.6 17.5 16.2 16.2 16.8 13.6C15.9 14.9 14.8 15.4 13.5 15.1C12.8 14.9 12.3 14.4 11.7 13.8C10.8 12.9 9.7 12 7.2 12Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      )

    case 'Redux':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M14.7 16.2C17.2 16 19.5 14.3 19.5 12.1C19.5 10.6 18.5 9.4 17 8.8M9.3 16.4C7 17.3 4.8 16.4 4 14.6C3.3 13 3.9 11 5.4 9.7M10.4 7.7C10.7 5.2 12.6 3.7 14.6 4.2C16.2 4.6 17.1 6.2 16.9 8.1"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="15.3" cy="16.2" r="1.4" fill="currentColor" />
          <circle cx="8.8" cy="16.3" r="1.4" fill="currentColor" />
          <circle cx="12.2" cy="7.9" r="1.4" fill="currentColor" />
        </svg>
      )

    case 'Node.js':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M12 2.8L20 7.4V16.6L12 21.2L4 16.6V7.4L12 2.8Z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M9.5 14.5V9.5L14.5 14.5V9.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )

    case 'Express':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M4.2 12H10.8C10.8 9.8 9.4 8.3 7.5 8.3C5.5 8.3 4.2 9.9 4.2 12.1C4.2 14.3 5.5 15.8 7.6 15.8C9 15.8 10 15.2 10.6 14.3"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M13.4 8.6L19.6 15.5M19.6 8.6L13.4 15.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      )

    case 'MongoDB':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M12 3.2C12 3.2 7.2 7.8 7.2 13.1C7.2 16.4 9.4 18.6 12 19.6C14.6 18.6 16.8 16.4 16.8 13.1C16.8 7.8 12 3.2 12 3.2Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M12 10.5V21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )

    case 'MySQL':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <ellipse cx="12" cy="6.2" rx="7" ry="2.7" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M5 6.2V17.8C5 19.3 8.1 20.5 12 20.5C15.9 20.5 19 19.3 19 17.8V6.2"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M5 12C5 13.5 8.1 14.7 12 14.7C15.9 14.7 19 13.5 19 12"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      )

    case 'Git/GitHub':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <circle cx="7" cy="6.5" r="2" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="7" cy="17.5" r="2" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="17" cy="9" r="2" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M7 8.5V15.5M17 11C17 14 14 15.5 7 15.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      )

    case 'VS Code':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M16.8 3.6L20.5 5.4V18.6L16.8 20.4L7.4 11.4L4.2 14L3 12.8L6.2 10L3 7.2L4.2 6L7.4 8.6L16.8 3.6Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M16.8 3.6V20.4" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      )

    case 'Vercel':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M12 4.2L20.5 19H3.5L12 4.2Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        </svg>
      )

    case 'Render':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M4.5 19.5V12C4.5 7.9 7.9 4.5 12 4.5H19.5V12C19.5 16.1 16.1 19.5 12 19.5H4.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="14.5" cy="9.5" r="2.2" fill="currentColor" />
        </svg>
      )

    case 'Postman':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <circle cx="12" cy="12" r="8.2" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M9.5 14.5L16 8M16 8H11.8M16 8V12.2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )

    case 'Antigravity':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M12 3.5L19 19.5L12 15.8L5 19.5L12 3.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="10.2" r="1.4" fill="currentColor" />
        </svg>
      )

    default:
      return <Cpu className={className} aria-hidden="true" />
  }
}
