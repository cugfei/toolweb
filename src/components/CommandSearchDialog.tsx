import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Box,
  Dialog,
  Divider,
  IconButton,
  InputBase,
  Stack,
  Typography,
  useTheme
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';
import SubdirectoryArrowLeftIcon from '@mui/icons-material/SubdirectoryArrowLeft';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import { Icon } from '@iconify/react/dist/offline';
import { filterTools, getToolsByCategory, tools } from '@tools/index';
import { DefinedTool } from '@tools/defineTool';
import { validNamespaces } from '../i18n';
import {
  BOOKMARKS_CHANGED_EVENT,
  getBookmarkedToolPaths
} from '@utils/bookmark';
import { getCategoryAccent, tokens } from 'config/muiConfig';

const POPULAR_PATHS = [
  'pdf/merge-pdf',
  'pdf/compress-pdf',
  'image-generic/compress',
  'image-generic/crop',
  'string/statistics',
  'string/remove-duplicate-lines'
];

interface CommandSearchDialogProps {
  open: boolean;
  onClose: () => void;
}

export default function CommandSearchDialog({
  open,
  onClose
}: CommandSearchDialogProps) {
  const { t } = useTranslation(validNamespaces);
  const theme = useTheme();
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [bookmarkPaths, setBookmarkPaths] = useState<string[]>(() =>
    getBookmarkedToolPaths()
  );

  useEffect(() => {
    const sync = () => setBookmarkPaths(getBookmarkedToolPaths());
    window.addEventListener(BOOKMARKS_CHANGED_EVENT, sync);
    return () => window.removeEventListener(BOOKMARKS_CHANGED_EVENT, sync);
  }, []);

  useEffect(() => {
    if (open) {
      setBookmarkPaths(getBookmarkedToolPaths());
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const categories = useMemo(() => getToolsByCategory([], t, tools), [t]);
  const toolsByPath = useMemo(
    () => new Map(tools.map((tool) => [tool.path, tool])),
    []
  );
  const categoryTitleByType = useMemo(
    () => new Map(categories.map((c) => [c.type, c.title])),
    [categories]
  );

  const sections = useMemo<
    { title: string; items: DefinedTool[]; isBookmark?: boolean }[]
  >(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      const list: {
        title: string;
        items: DefinedTool[];
        isBookmark?: boolean;
      }[] = [];
      const bookmarked = bookmarkPaths
        .map((p) => toolsByPath.get(p))
        .filter((item): item is DefinedTool => Boolean(item));
      if (bookmarked.length > 0) {
        list.push({
          title: t('translation:commandPalette.bookmarkedSection'),
          items: bookmarked,
          isBookmark: true
        });
      }
      const popular = POPULAR_PATHS.map((p) => toolsByPath.get(p)).filter(
        (item): item is DefinedTool => Boolean(item)
      );
      if (popular.length > 0) {
        list.push({
          title: t('translation:commandPalette.popularSection'),
          items: popular
        });
      }
      return list;
    }

    const matched = filterTools(tools, trimmed, [], t);
    const matchedPaths = new Set(matched.map((m) => m.path));
    return categories
      .map((category) => ({
        title: category.title,
        items: category.tools.filter((tool) => matchedPaths.has(tool.path))
      }))
      .filter((section) => section.items.length > 0);
  }, [query, bookmarkPaths, toolsByPath, categories, t]);

  const flatItems = useMemo(
    () => sections.flatMap((section) => section.items),
    [sections]
  );

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const handleSelect = (tool: DefinedTool) => {
    onClose();
    navigate('/' + tool.path);
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (flatItems.length === 0) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % flatItems.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex(
        (prev) => (prev - 1 + flatItems.length) % flatItems.length
      );
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const target = flatItems[activeIndex];
      if (target) handleSelect(target);
    }
  };

  let runningIndex = -1;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{
        sx: {
          mt: { xs: 4, sm: 10 },
          alignSelf: 'flex-start',
          overflow: 'hidden',
          bgcolor: 'background.paper'
        }
      }}
      slotProps={{
        backdrop: {
          sx: {
            backdropFilter: 'blur(4px)',
            backgroundColor:
              theme.palette.mode === 'dark'
                ? 'rgba(7, 8, 10, 0.72)'
                : 'rgba(22, 22, 20, 0.32)'
          }
        }
      }}
    >
      <Box
        onKeyDown={handleKeyDown}
        sx={{ display: 'flex', flexDirection: 'column', maxHeight: '72vh' }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1.25,
            px: 2.25,
            py: 1.5
          }}
        >
          <SearchIcon sx={{ color: 'text.secondary', fontSize: 22 }} />
          <InputBase
            inputRef={inputRef}
            fullWidth
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('translation:commandPalette.placeholder')}
            inputProps={{
              'aria-label': t('translation:commandPalette.placeholder')
            }}
            sx={{ fontSize: 15.5, color: 'text.primary' }}
          />
          {query && (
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
          )}
          <Box
            component="kbd"
            sx={{
              px: 0.9,
              py: 0.25,
              borderRadius: `${tokens.radius.xs}px`,
              border: `1px solid ${theme.palette.divider}`,
              color: 'text.secondary',
              fontSize: 11,
              fontFamily: 'inherit',
              fontWeight: 600
            }}
          >
            Esc
          </Box>
        </Box>

        <Divider />

        <Box sx={{ overflowY: 'auto', py: 1, px: 1 }}>
          {flatItems.length === 0 ? (
            <Box sx={{ py: 6, px: 2, textAlign: 'center' }}>
              <Typography variant="subtitle1" color="text.primary">
                {t('translation:commandPalette.noResult', {
                  query: query.trim()
                })}
              </Typography>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 0.75 }}
              >
                {t('translation:commandPalette.noResultHint')}
              </Typography>
            </Box>
          ) : (
            sections.map((section) => (
              <Box key={section.title} sx={{ mb: 1.25 }}>
                <Stack
                  direction="row"
                  alignItems="center"
                  spacing={0.75}
                  sx={{ px: 1.5, py: 0.75 }}
                >
                  {section.isBookmark && (
                    <BookmarkIcon
                      sx={{ fontSize: 13, color: 'primary.main' }}
                    />
                  )}
                  <Typography
                    variant="overline"
                    sx={{ color: 'text.secondary', lineHeight: 1.2 }}
                  >
                    {section.title}
                  </Typography>
                </Stack>
                {section.items.map((tool) => {
                  runningIndex += 1;
                  const idx = runningIndex;
                  const isActive = idx === activeIndex;
                  const accent = getCategoryAccent(
                    tool.type,
                    theme.palette.mode
                  );
                  return (
                    <Box
                      key={`${section.title}-${tool.path}`}
                      role="button"
                      tabIndex={-1}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => handleSelect(tool)}
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.5,
                        px: 1.5,
                        py: 1.1,
                        borderRadius: `${tokens.radius.sm}px`,
                        cursor: 'pointer',
                        bgcolor: isActive ? 'action.hover' : 'transparent',
                        transition: 'background-color 0.1s ease'
                      }}
                    >
                      <Box
                        sx={{
                          width: 34,
                          height: 34,
                          borderRadius: `${tokens.radius.sm}px`,
                          display: 'grid',
                          placeItems: 'center',
                          flexShrink: 0,
                          bgcolor: accent.soft,
                          color: accent.main
                        }}
                      >
                        <Icon icon={tool.icon} fontSize={19} />
                      </Box>
                      <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <Typography
                            variant="body1"
                            fontWeight={600}
                            noWrap
                            sx={{ fontSize: 14.5 }}
                          >
                            {t(tool.name)}
                          </Typography>
                          <Box
                            component="span"
                            sx={{
                              px: 0.85,
                              py: 0.15,
                              borderRadius: 999,
                              fontSize: 11,
                              fontWeight: 600,
                              color: accent.main,
                              bgcolor: accent.soft,
                              flexShrink: 0
                            }}
                          >
                            {categoryTitleByType.get(tool.type)}
                          </Box>
                        </Stack>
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
                          sx={{
                            fontSize: 16,
                            color: 'text.secondary',
                            flexShrink: 0
                          }}
                        />
                      )}
                    </Box>
                  );
                })}
              </Box>
            ))
          )}
        </Box>

        <Divider />
        <Stack
          direction="row"
          spacing={2.5}
          alignItems="center"
          sx={{
            px: 2.25,
            py: 1.1,
            bgcolor:
              theme.palette.mode === 'dark'
                ? tokens.surface.darkSubtle
                : tokens.surface.lightSubtle,
            color: 'text.secondary',
            fontSize: 12
          }}
        >
          <span>↑↓ {t('translation:commandPalette.navigateHint')}</span>
          <span>↵ {t('translation:commandPalette.openHint')}</span>
          <span>Esc {t('translation:commandPalette.closeHint')}</span>
        </Stack>
      </Box>
    </Dialog>
  );
}
