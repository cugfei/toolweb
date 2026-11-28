import { Box, Typography, useTheme } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { SITE } from 'config/site';
import { tokens } from 'config/muiConfig';

// Refined geometric stationery-stack emblem (renders 100% offline, theme-aware).
function Glyph({ size = 30 }: { size?: number }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2"
        width="28"
        height="28"
        rx="8"
        fill={isDark ? '#2152D4' : '#161614'}
      />
      <rect
        x="8"
        y="8.5"
        width="16"
        height="15"
        rx="2.5"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeOpacity="0.92"
      />
      <path
        d="M11.5 13h9M11.5 16.5h6.5"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="20.5" cy="19.5" r="2" fill={isDark ? '#FDE047' : '#60A5FA'} />
    </svg>
  );
}

export default function BrandMark({ compact = false }: { compact?: boolean }) {
  const theme = useTheme();
  const { i18n } = useTranslation();
  const label = i18n.language.startsWith('zh') ? SITE.name : SITE.nameEn;

  return (
    <Box
      component={RouterLink}
      to="/"
      aria-label={label}
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 1.25,
        textDecoration: 'none',
        borderRadius: tokens.radius.sm,
        transition: 'opacity 0.15s ease',
        '&:hover': { opacity: 0.86 }
      }}
    >
      <Glyph />
      {!compact && (
        <Typography
          component="span"
          sx={{
            color: theme.palette.text.primary,
            fontWeight: 700,
            fontSize: 16.5,
            letterSpacing: '-0.015em',
            lineHeight: 1
          }}
        >
          {label}
        </Typography>
      )}
    </Box>
  );
}
