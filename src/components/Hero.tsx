import { useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Box,
  ButtonBase,
  ClickAwayListener,
  IconButton,
  InputAdornment,
  Paper,
  Popper,
  Stack,
  TextField,
  Typography,
  useTheme
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';
import SubdirectoryArrowLeftIcon from '@mui/icons-material/SubdirectoryArrowLeft';
import { Icon } from '@iconify/react/dist/offline';
import { filterTools, getToolsByCategory, tools } from '@tools/index';
import { validNamespaces } from '../i18n';
import { getCategoryAccent, tokens } from 'config/muiConfig';

const isMac =
  typeof navigator !== 'undefined' &&
  /Mac|iPhone|iPad/.test(navigator.platform);
const shortcutLabel = isMac ? '⌘ K' : 'Ctrl K';

const FEATURED_SHORTCUT_PATHS = [
  'pdf/merge-pdf',
  'pdf/compress-pdf',
  'image-generic/compress',
  'image-generic/watermark',
  'string/statistics',
  'string/remove-duplicate-lines'
] as const;

export default function Hero() {
  const { t } = useTranslation(validNamespaces);
  const theme = useTheme();
  const navigate = useNavigate();
  const anchorRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const toolsByPath = useMemo(
    () => new Map(tools.map((tool) => [tool.path, tool])),
    []
  );

  const featuredShortcuts = useMemo(
    () =>
      FEATURED_SHORTCUT_PATHS.map((path) => toolsByPath.get(path)).filter(
        Boolean
      ),
    [toolsByPath]
  );

  const results = useMemo(() => filterTools(tools, query, [], t), [query, t]);
  const grouped = useMemo(() => {
    const byPath = new Map(results.map((tool) => [tool.path, tool]));
    return getToolsByCategory([], t, tools)
      .map((category) => ({
        title: category.title,
        type: category.type,
        tools: category.tools.filter((tool) => byPath.has(tool.path))
      }))
      .filter((category) => category.tools.length > 0);
  }, [results, t]);

  const flatGrouped = useMemo(
    () => grouped.flatMap((group) => group.tools),
    [grouped]
  );

  const goTo = (path: string) => {
    setOpen(false);
    setQuery('');
    navigate('/' + path);
  };

  let runningIndex = -1;

  return (
    <Box
      component="section"
      sx={{
        position: 'relative',
        zIndex: 1,
        maxWidth: 760,
        mx: 'auto',
        textAlign: 'center'
      }}
    >
      {/* Eyebrow privacy assurance pill */}
      <Box
        sx={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 1,
          px: 1.75,
          py: 0.6,
          mb: 2.5,
          borderRadius: 999,
          border: `1px solid ${theme.palette.divider}`,
          bgcolor: 'background.paper',
          boxShadow:
            theme.palette.mode === 'dark'
              ? '0 1px 2px rgba(0,0,0,0.3)'
              : '0 1px 3px rgba(22,22,20,0.05)'
        }}
      >
        <Box
          sx={{
            width: 7,
            height: 7,
            borderRadius: '50%',
            bgcolor: 'success.main',
            flexShrink: 0
          }}
        />
        <Typography
          variant="caption"
          sx={{
            color: 'text.secondary',
            fontWeight: 600,
            fontSize: 12.5,
            letterSpacing: '0.01em'
          }}
        >
          {t('translation:hero.eyebrow')}
        </Typography>
      </Box>

      {/* Editorial Display Headline */}
      <Typography
        variant="h1"
        sx={{
          fontSize: { xs: 30, sm: 38, md: 44 },
          lineHeight: 1.18,
          letterSpacing: '-0.025em',
          fontWeight: 800,
          color: 'text.primary'
        }}
      >
        {t('translation:hero.title')}
        <Box component="span" sx={{ color: 'primary.main' }}>
          {t('translation:hero.titleAccent')}
        </Box>
      </Typography>

      <Typography
        variant="body1"
        color="text.secondary"
        sx={{
          mt: 2,
          mx: 'auto',
          maxWidth: 580,
          fontSize: { xs: 14.5, md: 16 },
          lineHeight: 1.7
        }}
      >
        {t('translation:hero.description')}
      </Typography>

      {/* Tactile Elevated Search Box */}
      <ClickAwayListener onClickAway={() => setOpen(false)}>
        <Box
          ref={anchorRef}
          sx={{ position: 'relative', mt: 3.5, mx: 'auto', maxWidth: 620 }}
        >
          <TextField
            inputRef={inputRef}
            fullWidth
            size="medium"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                setOpen(false);
                inputRef.current?.blur();
              } else if (event.key === 'ArrowDown' && flatGrouped.length > 0) {
                event.preventDefault();
                setActiveIndex((prev) => (prev + 1) % flatGrouped.length);
              } else if (event.key === 'ArrowUp' && flatGrouped.length > 0) {
                event.preventDefault();
                setActiveIndex(
                  (prev) => (prev - 1 + flatGrouped.length) % flatGrouped.length
                );
              } else if (event.key === 'Enter' && flatGrouped[activeIndex]) {
                event.preventDefault();
                goTo(flatGrouped[activeIndex].path);
              }
            }}
            placeholder={t('translation:hero.search.placeholder')}
            aria-label={t('translation:hero.search.placeholder')}
            InputProps={{
              sx: {
                bgcolor: 'background.paper',
                borderRadius: `${tokens.radius.md}px`,
                fontSize: 15.5,
                py: 0.35,
                boxShadow:
                  theme.palette.mode === 'dark'
                    ? '0 8px 24px rgba(0, 0, 0, 0.32)'
                    : '0 8px 24px rgba(22, 22, 20, 0.06)',
                '& .MuiOutlinedInput-notchedOutline': {
                  borderColor: theme.palette.divider
                },
                '&:hover .MuiOutlinedInput-notchedOutline': {
                  borderColor: 'primary.main'
                }
              },
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: 'text.secondary', fontSize: 22 }} />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  {query ? (
                    <IconButton
                      size="small"
                      onClick={() => {
                        setQuery('');
                        inputRef.current?.focus();
                      }}
                      aria-label="Clear search"
                    >
                      <CloseIcon fontSize="small" />
                    </IconButton>
                  ) : (
                    <Box
                      component="kbd"
                      sx={{
                        display: { xs: 'none', sm: 'inline-block' },
                        px: 1,
                        py: 0.3,
                        borderRadius: `${tokens.radius.xs}px`,
                        border: `1px solid ${theme.palette.divider}`,
                        bgcolor:
                          theme.palette.mode === 'dark'
                            ? tokens.surface.darkSubtle
                            : tokens.surface.lightSubtle,
                        color: 'text.secondary',
                        fontFamily: 'inherit',
                        fontSize: 11.5,
                        fontWeight: 600
                      }}
                    >
                      {shortcutLabel}
                    </Box>
                  )}
                </InputAdornment>
              )
            }}
          />

          <Popper
            open={open && query.trim().length > 0}
            anchorEl={anchorRef.current}
            placement="bottom-start"
            sx={{
              zIndex: (muiTheme) => muiTheme.zIndex.modal,
              width: anchorRef.current?.clientWidth || '100%',
              pt: 0.75
            }}
          >
            <Paper
              elevation={0}
              sx={{
                maxHeight: 400,
                overflowY: 'auto',
                borderRadius: `${tokens.radius.md}px`,
                border: `1px solid ${theme.palette.divider}`,
                boxShadow:
                  theme.palette.mode === 'dark'
                    ? '0 20px 44px rgba(0, 0, 0, 0.55)'
                    : '0 16px 40px rgba(22, 22, 20, 0.12)',
                textAlign: 'left',
                p: 1
              }}
            >
              {flatGrouped.length === 0 ? (
                <Box
                  sx={{ p: 3, textAlign: 'center', color: 'text.secondary' }}
                >
                  {t('translation:hero.search.noResult')}
                </Box>
              ) : (
                grouped.map((group) => {
                  const accent = getCategoryAccent(
                    group.type,
                    theme.palette.mode
                  );
                  return (
                    <Box key={group.title} sx={{ mb: 1 }}>
                      <Typography
                        variant="overline"
                        component="div"
                        sx={{ px: 1.5, py: 0.6, color: 'text.secondary' }}
                      >
                        {group.title}
                      </Typography>
                      {group.tools.map((tool) => {
                        runningIndex += 1;
                        const idx = runningIndex;
                        const isActive = idx === activeIndex;
                        return (
                          <Box
                            key={tool.path}
                            role="button"
                            tabIndex={-1}
                            onMouseEnter={() => setActiveIndex(idx)}
                            onClick={() => goTo(tool.path)}
                            sx={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: 1.5,
                              px: 1.5,
                              py: 1,
                              borderRadius: `${tokens.radius.sm}px`,
                              cursor: 'pointer',
                              bgcolor: isActive
                                ? 'action.hover'
                                : 'transparent',
                              transition: 'background-color 0.1s ease'
                            }}
                          >
                            <Box
                              sx={{
                                width: 32,
                                height: 32,
                                borderRadius: `${tokens.radius.sm}px`,
                                display: 'grid',
                                placeItems: 'center',
                                flexShrink: 0,
                                bgcolor: accent.soft,
                                color: accent.main
                              }}
                            >
                              <Icon icon={tool.icon} fontSize={18} />
                            </Box>
                            <Box sx={{ flex: 1, minWidth: 0 }}>
                              <Typography
                                variant="body1"
                                fontWeight={600}
                                sx={{ fontSize: 14 }}
                              >
                                {t(tool.name)}
                              </Typography>
                              <Typography
                                variant="body2"
                                color="text.secondary"
                                noWrap
                                sx={{ fontSize: 12.5 }}
                              >
                                {t(tool.shortDescription)}
                              </Typography>
                            </Box>
                            {isActive && (
                              <SubdirectoryArrowLeftIcon
                                sx={{ fontSize: 16, color: 'text.secondary' }}
                              />
                            )}
                          </Box>
                        );
                      })}
                    </Box>
                  );
                })
              )}
            </Paper>
          </Popper>
        </Box>
      </ClickAwayListener>

      {/* Popular Direct Shortcut Pills */}
      <Stack
        direction="row"
        spacing={0.85}
        alignItems="center"
        justifyContent="center"
        sx={{ mt: 2.25, flexWrap: 'wrap', rowGap: 1 }}
      >
        <Typography
          variant="caption"
          sx={{ color: 'text.disabled', fontWeight: 500, mr: 0.25 }}
        >
          {t('translation:hero.search.quickLabel')}
        </Typography>
        {featuredShortcuts.map((tool) =>
          tool ? (
            <ButtonBase
              key={tool.path}
              onClick={() => goTo(tool.path)}
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 0.65,
                px: 1.25,
                py: 0.45,
                borderRadius: 999,
                border: `1px solid ${theme.palette.divider}`,
                bgcolor: 'background.paper',
                color: 'text.secondary',
                fontSize: 12.5,
                fontWeight: 500,
                transition:
                  'border-color 0.15s ease, color 0.15s ease, transform 0.15s ease',
                '&:hover': {
                  borderColor: 'primary.main',
                  color: 'primary.main',
                  transform: 'translateY(-1px)'
                }
              }}
            >
              <Icon icon={tool.icon} fontSize={14} />
              <span>{t(tool.name)}</span>
            </ButtonBase>
          ) : null
        )}
      </Stack>
    </Box>
  );
}
