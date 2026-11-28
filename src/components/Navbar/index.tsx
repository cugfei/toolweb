import {
  alpha,
  Box,
  ButtonBase,
  IconButton,
  Stack,
  Tooltip,
  Typography,
  useMediaQuery,
  useTheme
} from '@mui/material';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import SearchIcon from '@mui/icons-material/Search';
import { Icon } from '@iconify/react/dist/offline';
import { Mode } from 'components/App';
import BrandMark from 'components/BrandMark';
import { setLanguage } from 'i18n/index';
import { getCategoryAccent, tokens } from 'config/muiConfig';

const isMac =
  typeof navigator !== 'undefined' &&
  /Mac|iPhone|iPad/.test(navigator.platform);
const shortcutLabel = isMac ? '⌘K' : 'Ctrl K';

const NAV_CATEGORIES = [
  {
    type: 'pdf',
    path: '/categories/pdf',
    labelKey: 'categories.pdf.shortTitle' as const
  },
  {
    type: 'image-generic',
    path: '/categories/image-generic',
    labelKey: 'categories.image-generic.shortTitle' as const
  },
  {
    type: 'string',
    path: '/categories/string',
    labelKey: 'categories.string.shortTitle' as const
  },
  {
    type: 'audio',
    path: '/categories/audio',
    labelKey: 'categories.audio.shortTitle' as const
  }
] as const;

interface NavbarProps {
  mode: Mode;
  onChangeMode: () => void;
  onOpenSearch: () => void;
}

export default function Navbar({
  mode,
  onChangeMode,
  onOpenSearch
}: NavbarProps) {
  const { t, i18n } = useTranslation('translation');
  const theme = useTheme();
  const location = useLocation();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isZh = i18n.language.startsWith('zh');

  const modeIcon =
    mode === 'dark'
      ? 'ic:round-dark-mode'
      : mode === 'light'
        ? 'ic:round-light-mode'
        : 'ic:round-contrast';

  const modeDisplayName =
    mode === 'dark'
      ? t('navbar.modeNames.dark')
      : mode === 'light'
        ? t('navbar.modeNames.light')
        : t('navbar.modeNames.system');
  const modeLabel = t('navbar.mode', { mode: modeDisplayName });

  const toggleLanguage = () => {
    void setLanguage(isZh ? 'en' : 'zh');
  };

  const isCategoryActive = (type: string) => {
    if (location.pathname === `/categories/${type}`) return true;
    if (type === 'pdf' && location.pathname.startsWith('/pdf/')) return true;
    if (
      type === 'image-generic' &&
      location.pathname.startsWith('/image-generic/')
    )
      return true;
    if (type === 'string' && location.pathname.startsWith('/string/'))
      return true;
    if (type === 'audio' && location.pathname.startsWith('/audio/'))
      return true;
    return false;
  };

  return (
    <Box
      component="header"
      sx={{
        position: 'sticky',
        top: 0,
        zIndex: (muiTheme) => muiTheme.zIndex.appBar,
        bgcolor: alpha(theme.palette.background.default, 0.84),
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: `1px solid ${theme.palette.divider}`
      }}
    >
      <Box
        sx={{
          mx: 'auto',
          maxWidth: 1180,
          px: { xs: 2, md: 4 },
          height: { xs: 56, md: 62 },
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 2
        }}
      >
        {/* Left: Brand + Offline Status Pill */}
        <Stack direction="row" spacing={1.75} alignItems="center">
          <BrandMark compact={isMobile} />
          <Box
            sx={{
              display: { xs: 'none', lg: 'inline-flex' },
              alignItems: 'center',
              gap: 0.75,
              px: 1.15,
              py: 0.35,
              borderRadius: 999,
              border: `1px solid ${theme.palette.divider}`,
              bgcolor: 'background.paper'
            }}
          >
            <Box
              sx={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                bgcolor: 'success.main'
              }}
            />
            <Typography
              variant="caption"
              sx={{
                color: 'text.secondary',
                fontWeight: 500,
                fontSize: 11.5,
                lineHeight: 1
              }}
            >
              {t('navbar.localBadge')}
            </Typography>
          </Box>
        </Stack>

        {/* Center: Category Navigation */}
        <Stack
          component="nav"
          aria-label="Categories"
          direction="row"
          spacing={0.5}
          alignItems="center"
          sx={{
            display: { xs: 'none', md: 'flex' },
            p: 0.45,
            borderRadius: 999,
            border: `1px solid ${theme.palette.divider}`,
            bgcolor: 'background.paper'
          }}
        >
          <Box
            component={RouterLink}
            to="/"
            sx={{
              px: 1.6,
              py: 0.55,
              borderRadius: 999,
              fontSize: 13,
              fontWeight: 600,
              color:
                location.pathname === '/' ? 'text.primary' : 'text.secondary',
              bgcolor:
                location.pathname === '/' ? 'action.hover' : 'transparent',
              transition: 'background-color 0.15s ease, color 0.15s ease',
              '&:hover': { color: 'text.primary', bgcolor: 'action.hover' }
            }}
          >
            {t('navbar.allTools')}
          </Box>
          {NAV_CATEGORIES.map((item) => {
            const active = isCategoryActive(item.type);
            const accent = getCategoryAccent(item.type, theme.palette.mode);
            return (
              <Box
                key={item.type}
                component={RouterLink}
                to={item.path}
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 0.75,
                  px: 1.6,
                  py: 0.55,
                  borderRadius: 999,
                  fontSize: 13,
                  fontWeight: 600,
                  color: active ? accent.main : 'text.secondary',
                  bgcolor: active ? accent.soft : 'transparent',
                  transition: 'background-color 0.15s ease, color 0.15s ease',
                  '&:hover': {
                    color: active ? accent.main : 'text.primary',
                    bgcolor: active ? accent.soft : 'action.hover'
                  }
                }}
              >
                <Box
                  sx={{
                    width: 6,
                    height: 6,
                    borderRadius: '50%',
                    bgcolor: accent.main,
                    opacity: active ? 1 : 0.65
                  }}
                />
                {t(item.labelKey)}
              </Box>
            );
          })}
        </Stack>

        {/* Right: Quick Search + Language + Theme */}
        <Stack direction="row" spacing={1} alignItems="center">
          <ButtonBase
            onClick={onOpenSearch}
            aria-label={t('navbar.searchButton')}
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1,
              height: 36,
              px: { xs: 1.1, sm: 1.5 },
              borderRadius: `${tokens.radius.sm}px`,
              border: `1px solid ${theme.palette.divider}`,
              bgcolor: 'background.paper',
              color: 'text.secondary',
              transition: 'border-color 0.15s ease, color 0.15s ease',
              '&:hover': {
                borderColor: 'primary.main',
                color: 'text.primary'
              }
            }}
          >
            <SearchIcon sx={{ fontSize: 18 }} />
            <Typography
              variant="body2"
              sx={{
                display: { xs: 'none', sm: 'inline' },
                fontSize: 13,
                mr: 0.75
              }}
            >
              {t('navbar.searchButton')}
            </Typography>
            <Box
              component="kbd"
              sx={{
                display: { xs: 'none', sm: 'inline-flex' },
                alignItems: 'center',
                px: 0.75,
                py: 0.15,
                borderRadius: `${tokens.radius.xs}px`,
                border: `1px solid ${theme.palette.divider}`,
                bgcolor:
                  theme.palette.mode === 'dark'
                    ? tokens.surface.darkSubtle
                    : tokens.surface.lightSubtle,
                fontSize: 11,
                fontWeight: 600,
                fontFamily: 'inherit',
                color: 'text.secondary'
              }}
            >
              {shortcutLabel}
            </Box>
          </ButtonBase>

          <Tooltip title={t('navbar.language')}>
            <ButtonBase
              onClick={toggleLanguage}
              aria-label={t('navbar.language')}
              sx={{
                height: 36,
                px: 1.25,
                borderRadius: `${tokens.radius.sm}px`,
                border: `1px solid ${theme.palette.divider}`,
                bgcolor: 'background.paper',
                color: 'text.secondary',
                fontSize: 12.5,
                fontWeight: 700,
                letterSpacing: '0.02em',
                transition: 'border-color 0.15s ease, color 0.15s ease',
                '&:hover': {
                  borderColor: 'primary.main',
                  color: 'text.primary'
                }
              }}
            >
              {isZh ? 'EN' : '中文'}
            </ButtonBase>
          </Tooltip>

          <Tooltip title={modeLabel}>
            <IconButton
              onClick={onChangeMode}
              aria-label={modeLabel}
              sx={{
                width: 36,
                height: 36,
                border: `1px solid ${theme.palette.divider}`,
                bgcolor: 'background.paper',
                color: 'text.secondary',
                '&:hover': {
                  borderColor: 'primary.main',
                  color: 'text.primary',
                  bgcolor: 'background.paper'
                }
              }}
            >
              <Icon icon={modeIcon} fontSize={19} />
            </IconButton>
          </Tooltip>
        </Stack>
      </Box>
    </Box>
  );
}
