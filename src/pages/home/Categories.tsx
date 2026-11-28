import { useEffect, useMemo, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Box,
  ButtonBase,
  Divider,
  Grid,
  Stack,
  Typography,
  useTheme
} from '@mui/material';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import BookmarkRoundedIcon from '@mui/icons-material/BookmarkRounded';
import { Icon } from '@iconify/react/dist/offline';

import { getToolsByCategory } from '@tools/index';
import { ToolCategory } from '@tools/defineTool';
import { validNamespaces } from '../../i18n';
import { getCategoryAccent, tokens } from 'config/muiConfig';
import ToolCard from 'components/allTools/ToolCard';
import {
  BOOKMARKS_CHANGED_EVENT,
  getBookmarkedToolPaths
} from '@utils/bookmark';

const WORKFLOW_GROUPS = [
  {
    key: 'pdf',
    categoryType: 'pdf' as ToolCategory,
    paths: [
      'pdf/merge-pdf',
      'pdf/compress-pdf',
      'pdf/convert-to-pdf',
      'pdf/pdf-to-png'
    ]
  },
  {
    key: 'image',
    categoryType: 'image-generic' as ToolCategory,
    paths: [
      'image-generic/grid-split',
      'image-generic/stitch',
      'image-generic/compress',
      'image-generic/crop'
    ]
  },
  {
    key: 'text',
    categoryType: 'string' as ToolCategory,
    paths: [
      'string/statistics',
      'string/sensitive-check',
      'string/cn-typography',
      'string/zh-converter'
    ]
  },
  {
    key: 'audio',
    categoryType: 'audio' as ToolCategory,
    paths: [
      'audio/transcribe',
      'string/md-editor',
      'string/pinyin',
      'string/text-compare'
    ]
  }
] as const;

export default function Categories() {
  const { t } = useTranslation(validNamespaces);
  const theme = useTheme();
  const [selectedCategory, setSelectedCategory] = useState<
    'all' | ToolCategory
  >('all');
  const [bookmarkPaths, setBookmarkPaths] = useState<string[]>(() =>
    getBookmarkedToolPaths()
  );

  useEffect(() => {
    const sync = () => setBookmarkPaths(getBookmarkedToolPaths());
    window.addEventListener(BOOKMARKS_CHANGED_EVENT, sync);
    return () => window.removeEventListener(BOOKMARKS_CHANGED_EVENT, sync);
  }, []);

  const categories = useMemo(() => getToolsByCategory([], t), [t]);
  const toolsByPath = useMemo(
    () =>
      new Map(
        categories.flatMap((c) => c.tools).map((tool) => [tool.path, tool])
      ),
    [categories]
  );

  const bookmarkedTools = useMemo(
    () => bookmarkPaths.map((p) => toolsByPath.get(p)).filter(Boolean),
    [bookmarkPaths, toolsByPath]
  );

  const visibleCategories = useMemo(
    () =>
      selectedCategory === 'all'
        ? categories
        : categories.filter((c) => c.type === selectedCategory),
    [categories, selectedCategory]
  );

  return (
    <Box component="section" sx={{ width: '100%', maxWidth: 1180, mx: 'auto' }}>
      {/* Dynamic Bookmarks Strip — appears when user has saved tools */}
      {bookmarkedTools.length > 0 && (
        <Box sx={{ mt: { xs: 4, md: 5 } }}>
          <Stack
            direction="row"
            spacing={1}
            alignItems="center"
            sx={{ mb: 1.75 }}
          >
            <BookmarkRoundedIcon sx={{ fontSize: 19, color: 'primary.main' }} />
            <Typography variant="h3" sx={{ fontWeight: 700 }}>
              {t('translation:home.bookmarks')}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              ({bookmarkedTools.length})
            </Typography>
          </Stack>
          <Grid container spacing={1.5}>
            {bookmarkedTools.map((tool) =>
              tool ? (
                <Grid item xs={12} sm={6} md={4} key={`bm-${tool.path}`}>
                  <ToolCard
                    title={t(tool.name)}
                    description={t(tool.shortDescription)}
                    link={'/' + tool.path}
                    icon={tool.icon}
                    categoryType={tool.type}
                  />
                </Grid>
              ) : null
            )}
          </Grid>
        </Box>
      )}

      {/* Curated 3-Column Equal-Height Workflow Bento */}
      <Box sx={{ mt: { xs: 5, md: 6 } }}>
        <Box sx={{ mb: 2.5 }}>
          <Typography variant="h2">
            {t('translation:home.quickAccess')}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            {t('translation:home.quickAccessSubtitle')}
          </Typography>
        </Box>

        <Grid container spacing={2}>
          {WORKFLOW_GROUPS.map((group) => {
            const category = categories.find(
              (c) => c.type === group.categoryType
            );
            if (!category) return null;
            const accent = getCategoryAccent(
              group.categoryType,
              theme.palette.mode
            );
            const resolved = group.paths
              .map((path) => toolsByPath.get(path))
              .filter(Boolean);

            return (
              <Grid item xs={12} sm={6} md={3} key={group.key}>
                <Box
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    borderRadius: `${tokens.radius.lg}px`,
                    border: `1px solid ${theme.palette.divider}`,
                    bgcolor: 'background.paper',
                    overflow: 'hidden',
                    boxShadow:
                      theme.palette.mode === 'dark'
                        ? '0 2px 6px rgba(0, 0, 0, 0.25)'
                        : '0 2px 6px rgba(22, 22, 20, 0.035)'
                  }}
                >
                  {/* Top accent hairline */}
                  <Box sx={{ height: 3, bgcolor: accent.main }} />

                  {/* Workflow Card Header */}
                  <Box
                    sx={{
                      px: 2.5,
                      pt: 2.25,
                      pb: 1.75,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 1.5
                    }}
                  >
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <Box
                        sx={{
                          width: 38,
                          height: 38,
                          borderRadius: `${tokens.radius.sm}px`,
                          display: 'grid',
                          placeItems: 'center',
                          bgcolor: accent.soft,
                          color: accent.main,
                          border: `1px solid ${accent.border}`
                        }}
                      >
                        <Icon icon={category.icon} fontSize={21} />
                      </Box>
                      <Box>
                        <Typography
                          variant="subtitle1"
                          sx={{ fontWeight: 700, lineHeight: 1.25 }}
                        >
                          {t(`translation:home.personas.${group.key}`)}
                        </Typography>
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{ fontSize: 12 }}
                        >
                          {t('translation:home.toolCount', {
                            count: category.tools.length
                          })}
                        </Typography>
                      </Box>
                    </Stack>
                  </Box>

                  <Divider />

                  {/* Compact Shortcut Rows */}
                  <Stack sx={{ px: 1.25, py: 1, flex: 1 }} spacing={0.25}>
                    {resolved.map((tool) =>
                      tool ? (
                        <Box
                          key={tool.path}
                          component={RouterLink}
                          to={'/' + tool.path}
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1.25,
                            px: 1.25,
                            py: 1,
                            borderRadius: `${tokens.radius.sm}px`,
                            color: 'text.primary',
                            transition:
                              'background-color 0.14s ease, color 0.14s ease',
                            '&:hover': {
                              bgcolor: accent.soft,
                              color: accent.main,
                              '& [data-role="row-arrow"]': {
                                opacity: 1,
                                transform: 'translateX(0)'
                              }
                            }
                          }}
                        >
                          <Box
                            sx={{
                              color: accent.main,
                              display: 'inline-flex',
                              flexShrink: 0
                            }}
                          >
                            <Icon icon={tool.icon} fontSize={18} />
                          </Box>
                          <Typography
                            variant="body2"
                            sx={{
                              flex: 1,
                              fontWeight: 600,
                              fontSize: 13.75,
                              color: 'inherit'
                            }}
                            noWrap
                          >
                            {t(tool.name)}
                          </Typography>
                          <ArrowForwardRoundedIcon
                            data-role="row-arrow"
                            sx={{
                              fontSize: 15,
                              color: accent.main,
                              opacity: 0.35,
                              transform: 'translateX(-3px)',
                              transition:
                                'opacity 0.14s ease, transform 0.14s ease'
                            }}
                          />
                        </Box>
                      ) : null
                    )}
                  </Stack>

                  {/* Card Footer Link */}
                  <Box
                    component={RouterLink}
                    to={`/categories/${group.categoryType}`}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      px: 2.5,
                      py: 1.35,
                      borderTop: `1px solid ${theme.palette.divider}`,
                      bgcolor:
                        theme.palette.mode === 'dark'
                          ? tokens.surface.darkSubtle
                          : tokens.surface.lightSubtle,
                      color: 'text.secondary',
                      fontSize: 12.5,
                      fontWeight: 600,
                      transition: 'color 0.15s ease',
                      '&:hover': { color: accent.main }
                    }}
                  >
                    <span>
                      {t('translation:categories.seeAll')} · {category.title}
                    </span>
                    <ArrowForwardRoundedIcon sx={{ fontSize: 15 }} />
                  </Box>
                </Box>
              </Grid>
            );
          })}
        </Grid>
      </Box>

      {/* Filterable Full Tool Directory */}
      <Box sx={{ mt: { xs: 6, md: 8 } }}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          alignItems={{ xs: 'flex-start', sm: 'center' }}
          justifyContent="space-between"
          sx={{ mb: 3 }}
        >
          <Stack direction="row" spacing={1.25} alignItems="baseline">
            <Typography variant="h2">
              {t('translation:home.allTools')}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {t('translation:home.toolCount', { count: toolsByPath.size })}
            </Typography>
          </Stack>

          {/* Interactive Category Filter Segmented Pills */}
          <Stack
            direction="row"
            spacing={0.5}
            sx={{
              p: 0.5,
              borderRadius: `${tokens.radius.md}px`,
              border: `1px solid ${theme.palette.divider}`,
              bgcolor: 'background.paper',
              flexWrap: 'wrap'
            }}
          >
            <ButtonBase
              onClick={() => setSelectedCategory('all')}
              sx={{
                px: 1.6,
                py: 0.65,
                borderRadius: `${tokens.radius.sm}px`,
                fontSize: 13,
                fontWeight: 600,
                color:
                  selectedCategory === 'all'
                    ? 'primary.contrastText'
                    : 'text.secondary',
                bgcolor:
                  selectedCategory === 'all' ? 'primary.main' : 'transparent',
                transition: 'all 0.15s ease',
                '&:hover': {
                  bgcolor:
                    selectedCategory === 'all' ? 'primary.main' : 'action.hover'
                }
              }}
            >
              {t('translation:home.allCategories')} ({toolsByPath.size})
            </ButtonBase>

            {categories.map((category) => {
              const active = selectedCategory === category.type;
              const accent = getCategoryAccent(
                category.type,
                theme.palette.mode
              );
              return (
                <ButtonBase
                  key={category.type}
                  onClick={() => setSelectedCategory(category.type)}
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 0.75,
                    px: 1.6,
                    py: 0.65,
                    borderRadius: `${tokens.radius.sm}px`,
                    fontSize: 13,
                    fontWeight: 600,
                    color: active ? accent.main : 'text.secondary',
                    bgcolor: active ? accent.soft : 'transparent',
                    transition: 'all 0.15s ease',
                    '&:hover': {
                      bgcolor: active ? accent.soft : 'action.hover'
                    }
                  }}
                >
                  <Box
                    sx={{
                      width: 6,
                      height: 6,
                      borderRadius: '50%',
                      bgcolor: accent.main
                    }}
                  />
                  <span>
                    {category.title} ({category.tools.length})
                  </span>
                </ButtonBase>
              );
            })}
          </Stack>
        </Stack>

        {visibleCategories.map((category, idx) => {
          const accent = getCategoryAccent(category.type, theme.palette.mode);
          return (
            <Box
              key={category.type}
              sx={{
                mt: idx === 0 ? 1 : 5
              }}
            >
              <Stack
                direction="row"
                spacing={1.5}
                alignItems="center"
                justifyContent="space-between"
                sx={{
                  mb: 2.25,
                  pb: 1.5,
                  borderBottom: `1px solid ${theme.palette.divider}`
                }}
              >
                <Stack direction="row" spacing={1.5} alignItems="center">
                  <Box
                    sx={{
                      width: 36,
                      height: 36,
                      borderRadius: `${tokens.radius.sm}px`,
                      display: 'grid',
                      placeItems: 'center',
                      bgcolor: accent.soft,
                      color: accent.main,
                      border: `1px solid ${accent.border}`
                    }}
                  >
                    <Icon icon={category.icon} fontSize={20} />
                  </Box>
                  <Box>
                    <Typography variant="h3" sx={{ fontWeight: 700 }}>
                      {category.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {category.description}
                    </Typography>
                  </Box>
                </Stack>
                <Typography
                  variant="caption"
                  sx={{
                    display: { xs: 'none', sm: 'inline-flex' },
                    px: 1.25,
                    py: 0.4,
                    borderRadius: 999,
                    bgcolor: accent.soft,
                    color: accent.main,
                    fontWeight: 700
                  }}
                >
                  {t('translation:home.toolCount', {
                    count: category.tools.length
                  })}
                </Typography>
              </Stack>

              <Grid container spacing={2}>
                {category.tools.map((tool) => (
                  <Grid item xs={12} sm={6} lg={4} key={tool.path}>
                    <ToolCard
                      title={t(tool.name)}
                      description={t(tool.shortDescription)}
                      link={'/' + tool.path}
                      icon={tool.icon}
                      categoryType={category.type}
                    />
                  </Grid>
                ))}
              </Grid>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}
