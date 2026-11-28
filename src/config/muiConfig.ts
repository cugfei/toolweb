import { alpha, createTheme, PaletteMode, ThemeOptions } from '@mui/material';
import { SITE } from './site';

const FONT_STACK =
  '-apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC", "Segoe UI", Roboto, sans-serif';

export const MONO_FONT_STACK =
  '"SFMono-Regular", ui-monospace, Menlo, Monaco, Consolas, "Liberation Mono", monospace';

export const tokens = {
  radius: { xs: 6, sm: 8, md: 12, lg: 16, xl: 20 },
  border: {
    light: '#E6E2D8',
    lightStrong: '#D3CEC2',
    dark: '#2A2D34',
    darkStrong: '#3B3F4A'
  },
  surface: {
    lightCanvas: '#F6F4EE',
    lightPaper: '#FFFFFF',
    lightSubtle: '#EFECE4',
    darkCanvas: '#111215',
    darkPaper: '#181A1F',
    darkSubtle: '#20232A'
  },
  brand: SITE.themeColor
} as const;

export interface CategoryAccent {
  main: string;
  soft: string;
  border: string;
}

export function getCategoryAccent(
  type: string,
  mode: PaletteMode
): CategoryAccent {
  const isDark = mode === 'dark';
  switch (type) {
    case 'pdf':
      return isDark
        ? {
            main: '#F87171',
            soft: 'rgba(248, 113, 113, 0.13)',
            border: 'rgba(248, 113, 113, 0.28)'
          }
        : {
            main: '#C53929',
            soft: '#FDF1EF',
            border: '#F3C7C1'
          };
    case 'image-generic':
      return isDark
        ? {
            main: '#2DD4BF',
            soft: 'rgba(45, 212, 191, 0.13)',
            border: 'rgba(45, 212, 191, 0.28)'
          }
        : {
            main: '#0E7C6B',
            soft: '#ECF8F5',
            border: '#BCE4DC'
          };
    case 'audio':
      return isDark
        ? {
            main: '#B79CEF',
            soft: 'rgba(183, 156, 239, 0.14)',
            border: 'rgba(183, 156, 239, 0.30)'
          }
        : {
            main: '#6D4FA3',
            soft: '#F3EFFA',
            border: '#DACFF0'
          };
    case 'string':
    default:
      return isDark
        ? {
            main: '#7AA2FF',
            soft: 'rgba(122, 162, 255, 0.14)',
            border: 'rgba(122, 162, 255, 0.30)'
          }
        : {
            main: '#2152D4',
            soft: '#EEF3FF',
            border: '#C8D8FC'
          };
  }
}

function buildTheme(mode: PaletteMode) {
  const isDark = mode === 'dark';
  const borderColor = isDark ? tokens.border.dark : tokens.border.light;
  const borderStrong = isDark
    ? tokens.border.darkStrong
    : tokens.border.lightStrong;
  const primaryMain = isDark ? '#7AA2FF' : '#2152D4';
  const primaryDark = isDark ? '#9BB9FF' : '#183FA8';
  const canvasBg = isDark
    ? tokens.surface.darkCanvas
    : tokens.surface.lightCanvas;
  const paperBg = isDark ? tokens.surface.darkPaper : tokens.surface.lightPaper;
  const subtleBg = isDark
    ? tokens.surface.darkSubtle
    : tokens.surface.lightSubtle;
  const textPrimary = isDark ? '#F3F2EE' : '#161614';
  const textSecondary = isDark ? '#A4A19A' : '#5C5852';
  const textDisabled = isDark ? '#69665F' : '#969087';

  const options: ThemeOptions = {
    palette: {
      mode,
      primary: {
        main: primaryMain,
        dark: primaryDark,
        light: isDark ? '#5882F5' : '#4E77E6'
      },
      secondary: { main: isDark ? '#2DD4BF' : '#0E7C6B' },
      success: { main: isDark ? '#4ADE80' : '#15803D' },
      error: { main: isDark ? '#F87171' : '#C53929' },
      warning: { main: isDark ? '#FBBF24' : '#B45309' },
      divider: borderColor,
      background: {
        default: canvasBg,
        paper: paperBg
      },
      text: {
        primary: textPrimary,
        secondary: textSecondary,
        disabled: textDisabled
      },
      action: {
        hover: isDark ? 'rgba(255,255,255,0.045)' : 'rgba(22,22,20,0.035)',
        selected: isDark ? 'rgba(122,162,255,0.14)' : 'rgba(33,82,212,0.08)'
      }
    },
    typography: {
      fontFamily: FONT_STACK,
      h1: {
        fontSize: 34,
        fontWeight: 700,
        lineHeight: 1.2,
        letterSpacing: '-0.02em'
      },
      h2: {
        fontSize: 22,
        fontWeight: 700,
        lineHeight: 1.3,
        letterSpacing: '-0.015em'
      },
      h3: {
        fontSize: 18,
        fontWeight: 600,
        lineHeight: 1.35,
        letterSpacing: '-0.01em'
      },
      h4: {
        fontSize: 15,
        fontWeight: 600,
        lineHeight: 1.4
      },
      subtitle1: { fontSize: 15, fontWeight: 600 },
      subtitle2: { fontSize: 13, fontWeight: 600 },
      body1: { fontSize: 15, lineHeight: 1.65 },
      body2: { fontSize: 13, lineHeight: 1.55 },
      overline: {
        fontSize: 11,
        fontWeight: 700,
        letterSpacing: '0.08em',
        lineHeight: 1.6
      },
      button: { textTransform: 'none', fontWeight: 600 }
    },
    shape: { borderRadius: tokens.radius.md },
    zIndex: { snackbar: 100000 },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            backgroundColor: canvasBg,
            color: textPrimary,
            overflowX: 'hidden'
          },
          '::selection': {
            backgroundColor: alpha(primaryMain, isDark ? 0.35 : 0.18)
          }
        }
      },
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: {
            borderRadius: tokens.radius.sm,
            fontWeight: 600,
            transition:
              'background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease, transform 0.12s ease'
          },
          outlined: {
            borderColor,
            '&:hover': {
              borderColor: borderStrong,
              backgroundColor: subtleBg
            }
          },
          sizeLarge: { minHeight: 44 }
        }
      },
      MuiIconButton: {
        styleOverrides: {
          root: {
            borderRadius: tokens.radius.sm
          }
        }
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: tokens.radius.md,
            border: `1px solid ${borderColor}`,
            boxShadow: isDark
              ? '0 1px 2px rgba(0, 0, 0, 0.25)'
              : '0 1px 2px rgba(22, 22, 20, 0.04)',
            backgroundImage: 'none',
            transition:
              'border-color 0.18s ease, box-shadow 0.18s ease, transform 0.18s ease'
          }
        }
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none'
          }
        }
      },
      MuiDialog: {
        styleOverrides: {
          paper: {
            borderRadius: tokens.radius.lg,
            border: `1px solid ${borderColor}`,
            boxShadow: isDark
              ? '0 24px 48px rgba(0, 0, 0, 0.55)'
              : '0 24px 48px rgba(22, 22, 20, 0.14)'
          }
        }
      },
      MuiMenu: {
        styleOverrides: {
          paper: {
            borderRadius: tokens.radius.md,
            border: `1px solid ${borderColor}`,
            boxShadow: isDark
              ? '0 12px 28px rgba(0, 0, 0, 0.45)'
              : '0 12px 28px rgba(22, 22, 20, 0.10)'
          }
        }
      },
      MuiTextField: {
        defaultProps: { size: 'small' }
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: tokens.radius.sm,
            backgroundColor: paperBg,
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor
            },
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: borderStrong
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderWidth: '1.5px',
              borderColor: primaryMain
            }
          }
        }
      },
      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: tokens.radius.sm,
            fontWeight: 500
          }
        }
      },
      MuiTooltip: {
        defaultProps: { arrow: true },
        styleOverrides: {
          tooltip: {
            borderRadius: tokens.radius.xs,
            fontSize: 12,
            fontWeight: 500,
            padding: '5px 10px'
          }
        }
      }
    }
  };

  return createTheme(options);
}

export const lightTheme = buildTheme('light');
export const darkTheme = buildTheme('dark');
