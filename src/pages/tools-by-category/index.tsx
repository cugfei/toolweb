import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Box,
  InputAdornment,
  Stack,
  TextField,
  Typography,
  useTheme
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { Link as RouterLink, Navigate, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { useTranslation } from 'react-i18next';
import { Icon } from '@iconify/react/dist/offline';
import { filterTools, getToolsByCategory } from '@tools/index';
import { validNamespaces } from '../../i18n';
import { SITE } from 'config/site';
import { getCategoryAccent, tokens } from 'config/muiConfig';
import ToolBreadcrumb from 'components/ToolBreadcrumb';
import ToolCard from 'components/allTools/ToolCard';

export default function ToolsByCategory() {
  const { categoryName } = useParams();
  const { t } = useTranslation(validNamespaces);
  const theme = useTheme();
  const [searchTerm, setSearchTerm] = useState('');
  const mainContentRef = useRef<HTMLDivElement>(null);

  const allCategories = useMemo(() => getToolsByCategory([], t), [t]);
  const category = useMemo(
    () => allCategories.find(({ type }) => type === categoryName),
    [allCategories, categoryName]
  );
  const categoryTools = useMemo(
    () => filterTools(category?.tools ?? [], searchTerm, [], t),
    [category, searchTerm, t]
  );

  useEffect(() => {
    setSearchTerm('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [categoryName]);

  if (!category) return <Navigate to="/" replace />;

  const accent = getCategoryAccent(category.type, theme.palette.mode);

  return (
    <Box component="main" sx={{ px: { xs: 2, md: 4 }, py: { xs: 3, md: 5 } }}>
      <Helmet>
        <title>{`${category.title} - ${SITE.name}`}</title>
      </Helmet>
      <Box sx={{ mx: 'auto', maxWidth: 1180 }}>
        <ToolBreadcrumb
          items={[
            { title: t('translation:header.allTools'), link: '/' },
            { title: category.title }
          ]}
        />

        {/* Category Header Banner */}
        <Box
          sx={{
            mt: 2.5,
            p: { xs: 2.5, md: 3.5 },
            borderRadius: `${tokens.radius.lg}px`,
            border: `1px solid ${theme.palette.divider}`,
            bgcolor: 'background.paper',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: 3,
              bgcolor: accent.main
            }}
          />
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            spacing={2.5}
            alignItems={{ xs: 'flex-start', md: 'center' }}
            justifyContent="space-between"
          >
            <Stack direction="row" spacing={2} alignItems="center">
              <Box
                sx={{
                  width: 52,
                  height: 52,
                  borderRadius: `${tokens.radius.md}px`,
                  display: 'grid',
                  placeItems: 'center',
                  bgcolor: accent.soft,
                  color: accent.main,
                  border: `1px solid ${accent.border}`,
                  flexShrink: 0
                }}
              >
                <Icon icon={category.icon} fontSize={28} />
              </Box>
              <Box>
                <Stack direction="row" spacing={1.25} alignItems="center">
                  <Typography
                    variant="h1"
                    sx={{ fontSize: { xs: 24, md: 28 } }}
                  >
                    {category.title}
                  </Typography>
                  <Box
                    component="span"
                    sx={{
                      px: 1.15,
                      py: 0.25,
                      borderRadius: 999,
                      bgcolor: accent.soft,
                      color: accent.main,
                      fontSize: 12,
                      fontWeight: 700
                    }}
                  >
                    {t('translation:home.toolCount', {
                      count: category.tools.length
                    })}
                  </Box>
                </Stack>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 0.65, maxWidth: 560, fontSize: 14 }}
                >
                  {category.description}
                </Typography>
              </Box>
            </Stack>

            <TextField
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder={t('translation:hero.search.placeholder')}
              aria-label={t('translation:hero.search.placeholder')}
              sx={{ width: { xs: '100%', md: 320 } }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon
                      sx={{ color: 'text.secondary', fontSize: 20 }}
                    />
                  </InputAdornment>
                )
              }}
            />
          </Stack>

          {/* Category Switcher Pills */}
          <Stack
            direction="row"
            spacing={1}
            sx={{
              mt: 2.5,
              pt: 2,
              borderTop: `1px solid ${theme.palette.divider}`,
              flexWrap: 'wrap',
              rowGap: 1
            }}
          >
            {allCategories.map((item) => {
              const isCurrent = item.type === category.type;
              const itemAccent = getCategoryAccent(
                item.type,
                theme.palette.mode
              );
              return (
                <Box
                  key={item.type}
                  component={RouterLink}
                  to={`/categories/${item.type}`}
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 0.75,
                    px: 1.5,
                    py: 0.55,
                    borderRadius: 999,
                    fontSize: 13,
                    fontWeight: 600,
                    border: `1px solid ${
                      isCurrent ? itemAccent.border : theme.palette.divider
                    }`,
                    bgcolor: isCurrent ? itemAccent.soft : 'transparent',
                    color: isCurrent ? itemAccent.main : 'text.secondary',
                    transition: 'all 0.15s ease',
                    '&:hover': {
                      borderColor: itemAccent.main,
                      color: itemAccent.main
                    }
                  }}
                >
                  <Box
                    sx={{
                      width: 6,
                      height: 6,
                      borderRadius: '50%',
                      bgcolor: itemAccent.main
                    }}
                  />
                  <span>
                    {item.title} ({item.tools.length})
                  </span>
                </Box>
              );
            })}
          </Stack>
        </Box>

        <Box ref={mainContentRef} sx={{ scrollMarginTop: 24, mt: 3.5 }}>
          {categoryTools.length === 0 ? (
            <Box
              sx={{
                py: 8,
                px: 2,
                textAlign: 'center',
                borderRadius: `${tokens.radius.md}px`,
                border: `1px dashed ${theme.palette.divider}`,
                bgcolor: 'background.paper'
              }}
            >
              <Typography variant="h3" color="text.primary">
                {t('translation:toolsByCategory.noResultsTitle')}
              </Typography>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 0.75 }}
              >
                {t('translation:toolsByCategory.noResultsDescription')}
              </Typography>
            </Box>
          ) : (
            <Box
              sx={{
                display: 'grid',
                gap: 2,
                gridTemplateColumns: {
                  xs: '1fr',
                  sm: 'repeat(2, 1fr)',
                  lg: 'repeat(3, 1fr)'
                }
              }}
            >
              {categoryTools.map((tool) => (
                <ToolCard
                  key={tool.path}
                  title={t(tool.name)}
                  description={t(tool.shortDescription)}
                  link={'/' + tool.path}
                  icon={tool.icon}
                  categoryType={category.type}
                />
              ))}
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
}
