import React from 'react';

export default function DineviqLogo({
  size = 'md',
  theme = 'light',
  className = '',
  onClick
}) {
  const isDark = theme === 'dark';

  const heightPx = {
    xs: 26,
    sm: 32,
    md: 38,
    lg: 46,
    xl: 56,
  }[size] || 38;

  return (
    <div
      onClick={onClick}
      className={`dineviq-brand-logo ${className}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        userSelect: 'none',
        cursor: onClick ? 'pointer' : 'default',
        textDecoration: 'none',
        ...(isDark
          ? {
              background: '#ffffff',
              padding: '6px 12px',
              borderRadius: '10px',
              boxShadow: '0 4px 14px rgba(0, 0, 0, 0.25)'
            }
          : {})
      }}
    >
      <img
        src="/logo.png"
        alt="DineviQ — Restaurant & Cafe OS"
        style={{
          height: `${heightPx}px`,
          width: 'auto',
          maxWidth: '180px',
          objectFit: 'contain',
          display: 'block'
        }}
      />
    </div>
  );
}
