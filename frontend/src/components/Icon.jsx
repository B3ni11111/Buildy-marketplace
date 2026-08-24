export function Icon({ name, size = 24, color = 'currentColor', className = '' }) {
  const iconProps = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: color,
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className,
    style: { display: 'inline-block' },
  };

  const icons = {
    pipe: (
      <svg {...iconProps}>
        <path d="M3 6h4c1.1 0 2 .9 2 2v2c0 1.1.9 2 2 2h4" />
        <path d="M9 2v4" />
        <path d="M15 6v4" />
        <path d="M9 14v4" />
        <path d="M3 14h2" />
        <path d="M19 6h2" />
      </svg>
    ),
    lightning: (
      <svg {...iconProps}>
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
    hammer: (
      <svg {...iconProps}>
        <path d="M6 2h6v6" />
        <path d="M6 2l8 10" />
        <path d="M14 12l6-8" />
        <path d="M15 13l3 3" />
        <path d="M18 16c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
      </svg>
    ),
    palette: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="9" />
        <circle cx="6" cy="6" r="1.5" fill={color} />
        <circle cx="18" cy="6" r="1.5" fill={color} />
        <circle cx="18" cy="18" r="1.5" fill={color} />
        <circle cx="8" cy="16" r="1.5" fill={color} />
      </svg>
    ),
    broom: (
      <svg {...iconProps}>
        <path d="M3 3h10v2H3V3z" />
        <path d="M4 5v12c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V5" />
        <path d="M9 1v4" />
      </svg>
    ),
    snowflake: (
      <svg {...iconProps}>
        <line x1="12" y1="1" x2="12" y2="23" />
        <line x1="1" y1="12" x2="23" y2="12" />
        <line x1="4.22" y1="4.22" x2="19.78" y2="19.78" />
        <line x1="19.78" y1="4.22" x2="4.22" y2="19.78" />
      </svg>
    ),
    star: (
      <svg {...iconProps}>
        <polygon points="12 2 15.09 10.26 23.77 10.26 17.39 16.56 19.54 24.75 12 19.1 4.46 24.75 6.61 16.56 0.23 10.26 8.91 10.26 12 2" />
      </svg>
    ),
    briefcase: (
      <svg {...iconProps}>
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      </svg>
    ),
    user: (
      <svg {...iconProps}>
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
    settings: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 1v6m0 6v6M4.22 4.22l4.24 4.24m3.08 3.08l4.24 4.24M1 12h6m6 0h6M4.22 19.78l4.24-4.24m3.08-3.08l4.24-4.24M19.78 19.78l-4.24-4.24m-3.08-3.08l-4.24-4.24M19.78 4.22l-4.24 4.24m-3.08 3.08l-4.24 4.24" />
      </svg>
    ),
    logout: (
      <svg {...iconProps}>
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
        <polyline points="16 17 21 12 16 7" />
        <line x1="21" y1="12" x2="9" y2="12" />
      </svg>
    ),
    mapPin: (
      <svg {...iconProps}>
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    calendar: (
      <svg {...iconProps}>
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
    clock: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    dollarSign: (
      <svg {...iconProps}>
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
    check: (
      <svg {...iconProps}>
        <polyline points="20 6 9 17 4 12" />
      </svg>
    ),
    chevronDown: (
      <svg {...iconProps}>
        <polyline points="6 9 12 15 18 9" />
      </svg>
    ),
    messageSquare: (
      <svg {...iconProps}>
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  };

  return icons[name] || <svg {...iconProps}><circle cx="12" cy="12" r="10" /></svg>;
}
