import React from "react";

export function IntegrationBrandLogo({ id, className = "h-7 w-7" }: { id: string; className?: string }) {
  switch (id) {
    case "google-meet":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="2" y="2" width="28" height="28" rx="8" fill="#FFFFFF" />
          <path d="M18.5 11.5v9l-4.5-3.2V14.7l4.5-3.2z" fill="#00832D" />
          <path d="M18.5 11.5L24 7.8v16.4l-5.5-3.7v-9z" fill="#00AC47" />
          <path d="M7.5 11.5h7v3.2h-3.8v2.6h3.8v3.2h-7c-1 0-1.5-.6-1.5-1.6v-5.8c0-1 .5-1.6 1.5-1.6z" fill="#0066DA" />
          <path d="M7.5 11.5h7l-2.5 3.2H7.5v-3.2z" fill="#EA4335" />
          <path d="M7.5 17.3h4.5l2.5 3.2h-7v-3.2z" fill="#FFBA00" />
        </svg>
      );
    case "google-calendar":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="2" y="2" width="28" height="28" rx="8" fill="#FFFFFF" />
          <rect x="7" y="7" width="18" height="18" rx="3" fill="#4285F4" />
          <rect x="9.5" y="10.5" width="13" height="12" rx="1.5" fill="#FFFFFF" />
          <path d="M9.5 20.5h13v2c0 .6-.4 1-1 1h-11c-.6 0-1-.4-1-1v-2z" fill="#FBBC05" />
          <path d="M19.5 19.5l3-3v5.5h-3v-2.5z" fill="#EA4335" />
          <text x="16" y="19" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#1967D2" fontFamily="sans-serif">
            31
          </text>
        </svg>
      );
    case "gmail-smtp":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="2" y="2" width="28" height="28" rx="8" fill="#FFFFFF" />
          <path d="M6.5 22.5V11.2l3.8 2.8v8.5H6.5z" fill="#4285F4" />
          <path d="M25.5 22.5V11.2l-3.8 2.8v8.5h3.8z" fill="#34A853" />
          <path d="M21.7 14l3.8-2.8V9.8c0-1.1-1.3-1.7-2.2-1l-7.3 5.5-7.3-5.5c-.9-.7-2.2-.1-2.2 1v1.4l3.8 2.8 5.7 4.3 5.7-4.3z" fill="#EA4335" />
        </svg>
      );
    case "amazon-ses":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="2" y="2" width="28" height="28" rx="8" fill="#232F3E" />
          <rect x="7" y="9" width="18" height="12" rx="2" fill="none" stroke="#FF9900" strokeWidth="2" />
          <path d="M8 10l8 6 8-6" fill="none" stroke="#FF9900" strokeWidth="2" strokeLinecap="round" />
          <path d="M9 24.5c4.5 2.2 9.5 2.2 14 0" fill="none" stroke="#FF9900" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="2" y="2" width="28" height="28" rx="8" fill="#25D366" />
          <path
            d="M16 7.5a8.5 8.5 0 0 0-7.4 12.7L7.5 24.5l4.4-1.1A8.5 8.5 0 1 0 16 7.5zm4.8 11.8c-.2.6-1.2 1.1-1.7 1.2-.5.1-1 .1-1.7-.1-1.6-.5-3.4-1.8-4.5-3.3-.4-.6-.9-1.4-.9-2.2s.4-1.2.6-1.4c.2-.2.4-.2.6-.2h.4c.1 0 .3.1.4.4l.7 1.7c.1.2 0 .4-.1.5l-.4.5c-.1.1-.2.3-.1.5.3.6.9 1.4 1.8 1.9.2.1.4.1.5 0l.6-.7c.1-.1.3-.2.5-.1l1.6.8c.2.1.3.2.3.4v.6z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "zoho-recruit":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="2" y="2" width="28" height="28" rx="8" fill="#FFFFFF" />
          <rect x="5" y="10" width="5.5" height="12" rx="1.2" transform="rotate(-8 7.7 16)" fill="#E42527" />
          <rect x="10.5" y="9.5" width="5.5" height="12" rx="1.2" transform="rotate(6 13.2 15.5)" fill="#089949" />
          <rect x="16" y="10" width="5.5" height="12" rx="1.2" transform="rotate(-5 18.7 16)" fill="#226DB4" />
          <rect x="21.5" y="9.5" width="5.5" height="12" rx="1.2" transform="rotate(7 24.2 15.5)" fill="#F9B217" />
        </svg>
      );
    case "google-sign-in":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="2" y="2" width="28" height="28" rx="8" fill="#FFFFFF" />
          <path d="M24.6 16.2c0-.6-.1-1.3-.2-1.9H16v3.7h4.8c-.2 1.1-.8 2.1-1.8 2.7v2.3h2.9c1.7-1.6 2.7-3.9 2.7-6.8z" fill="#4285F4" />
          <path d="M16 25c2.4 0 4.5-.8 6-2.2l-2.9-2.3c-.8.5-1.9.9-3.1.9-2.4 0-4.4-1.6-5.1-3.8H7.9v2.4C9.4 23 12.5 25 16 25z" fill="#34A853" />
          <path d="M10.9 17.6c-.2-.5-.3-1.1-.3-1.6s.1-1.1.3-1.6V12H7.9C7.3 13.2 7 14.6 7 16s.3 2.8.9 4l3-2.4z" fill="#FBBC05" />
          <path d="M16 10.6c1.3 0 2.5.5 3.4 1.3l2.6-2.6C20.5 7.9 18.4 7 16 7c-3.5 0-6.6 2-8.1 5l3 2.4c.7-2.2 2.7-3.8 5.1-3.8z" fill="#EA4335" />
        </svg>
      );
    case "slack":
    default:
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="2" y="2" width="28" height="28" rx="8" fill="#FFFFFF" />
          <path d="M11.8 18a1.7 1.7 0 1 1-1.7-1.7h1.7V18zm.9 0a1.7 1.7 0 0 1 3.4 0v4.3a1.7 1.7 0 1 1-3.4 0V18z" fill="#E01E5A" />
          <path d="M14 11.8a1.7 1.7 0 1 1 1.7-1.7v1.7H14zm0 .9a1.7 1.7 0 0 1 0 3.4H9.7a1.7 1.7 0 1 1 0-3.4H14z" fill="#36C5F0" />
          <path d="M20.2 14a1.7 1.7 0 1 1 1.7 1.7h-1.7V14zm-.9 0a1.7 1.7 0 0 1-3.4 0V9.7a1.7 1.7 0 1 1 3.4 0V14z" fill="#2EB67D" />
          <path d="M18 20.2a1.7 1.7 0 1 1-1.7 1.7v-1.7H18zm0-.9a1.7 1.7 0 0 1 0-3.4h4.3a1.7 1.7 0 1 1 0 3.4H18z" fill="#ECB22E" />
        </svg>
      );
  }
}
