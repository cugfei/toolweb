import { useEffect, useState } from 'react';
import { Box, Button, Stack, Typography, useTheme } from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { Icon } from '@iconify/react/dist/offline';
import type { IconifyIcon } from '@iconify/react/dist/offline';

import { useTranslation } from 'react-i18next';
import {
  BOOKMARKS_CHANGED_EVENT,
  isBookmarked,
  toggleBookmarked
} from '@utils/bookmark';
import { getToolsByCategory } from '@tools/index';
import { getCategoryAccent, tokens } from 'config/muiConfig';
import ToolBreadcrumb from './ToolBreadcrumb';

interface ToolHeaderProps {
  title: string;
  description: string;
  icon?: IconifyIcon | string;
  type: string;
  path: string;
}

export default function ToolHeader({
  icon,
  title,
  description,
  type,
  path
}: ToolHeaderProps) {
  const theme = useTheme();
  const { t } = useTranslation('translation');
  const [bookmarked, setBookmarked] = useState<boolean>(() =>
    isBookmarked(path)
  );
  const category = getToolsByCategory([], t).find((item) => item.type === type);
  const categoryTitle = category?.rawTitle ?? t('header.allTools');
  const accent = getCategoryAccent(type, theme.palette.mode);

  useEffect(() => {
    const sync = () => setBookmarked(isBookmarked(path));
    window.addEventListener(BOOKMARKS_CHANGED_EVENT, sync);
    return () => window.removeEventListener(BOOKMARKS_CHANGED_EVENT, sync);
  }, [path]);

  return (
    <Box
      component="header"
      sx={{
        mt: { xs: 3, md: 4 },
        mb: { xs: 3, md: 4 },
        pb: { xs: 2.5, md: 3 },
        borderBottom: `1px solid ${theme.palette.divider}`
      }}
    >
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        spacing={2}
        sx={{ flexWrap: 'wrap', rowGap: 1 }}
      >
        <ToolBreadcrumb
          items={[
            { title: t('header.allTools'), link: '/' },
            ...(category
              ? [{ title: categoryTitle, link: '/categories/' + type }]
              : []),
            { title }
          ]}
        />

        <Stack direction="row" spacing={1} alignItems="center">
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 0.65,
              px: 1.15,
              py: 0.35,
              borderRadius: 999,
              border: `1px solid ${theme.palette.divider}`,
              bgcolor: 'background.paper',
              color: 'text.secondary',
              fontSize: 12,
              fontWeight: 500
            }}
          >
            <LockOutlinedIcon sx={{ fontSize: 13, color: 'success.main' }} />
            <span>{t('toolHeader.localBadge')}</span>
          </Box>
          <Button
            size="small"
            variant={bookmarked ? 'contained' : 'outlined'}
            aria-pressed={bookmarked}
            onClick={() => {
              toggleBookmarked(path);
              setBookmarked(!bookmarked);
            }}
            startIcon={
              <Icon
                fontSize={16}
                icon={bookmarked ? 'mdi:bookmark' : 'mdi:bookmark-plus-outline'}
              />
            }
            sx={{
              borderRadius: 999,
              px: 1.5,
              py: 0.4,
              fontSize: 12.5,
              ...(bookmarked
                ? {
                    bgcolor: accent.main,
                    color: '#fff',
                    '&:hover': { bgcolor: accent.main, opacity: 0.9 }
                  }
                : {
                    color: 'text.secondary',
                    bgcolor: 'background.paper',
                    '&:hover': {
                      borderColor: accent.main,
                      color: accent.main,
                      bgcolor: accent.soft
                    }
                  })
            }}
          >
            {bookmarked ? t('toolHeader.bookmarked') : t('toolHeader.bookmark')}
          </Button>
        </Stack>
      </Stack>

      <Stack
        direction="row"
        spacing={{ xs: 1.75, md: 2.25 }}
        alignItems="center"
        sx={{ mt: 2.5 }}
      >
        {icon && (
          <Box
            aria-hidden
            sx={{
              width: { xs: 48, md: 58 },
              height: { xs: 48, md: 58 },
              flexShrink: 0,
              borderRadius: `${tokens.radius.md}px`,
              display: 'grid',
              placeItems: 'center',
              bgcolor: accent.soft,
              color: accent.main,
              border: `1px solid ${accent.border}`
            }}
          >
            <Icon icon={icon} fontSize={30} />
          </Box>
        )}
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography
            variant="h1"
            sx={{ fontSize: { xs: 24, md: 30 }, lineHeight: 1.2 }}
          >
            {title}
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ mt: 0.65, maxWidth: 720, fontSize: { xs: 14, md: 15 } }}
          >
            {description}
          </Typography>
        </Box>
      </Stack>
    </Box>
  );
}
