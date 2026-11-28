import { useEffect, useState } from 'react';
import {
  Box,
  Card,
  CardActionArea,
  IconButton,
  Tooltip,
  Typography,
  useTheme
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import { Icon } from '@iconify/react/dist/offline';
import { ToolCardProps } from './AllTools';
import { getCategoryAccent, tokens } from 'config/muiConfig';
import {
  BOOKMARKS_CHANGED_EVENT,
  isBookmarked,
  toggleBookmarked
} from '@utils/bookmark';

export default function ToolCard({
  title,
  description,
  link,
  icon,
  categoryType
}: ToolCardProps) {
  const theme = useTheme();
  const { t } = useTranslation('translation');
  const toolPath = link.replace(/^\//, '');
  const inferredType =
    categoryType ??
    (toolPath.startsWith('pdf/')
      ? 'pdf'
      : toolPath.startsWith('image-generic/')
        ? 'image-generic'
        : toolPath.startsWith('audio/')
          ? 'audio'
          : 'string');
  const accent = getCategoryAccent(inferredType, theme.palette.mode);

  const [bookmarked, setBookmarked] = useState<boolean>(() =>
    isBookmarked(toolPath)
  );

  useEffect(() => {
    const sync = () => setBookmarked(isBookmarked(toolPath));
    window.addEventListener(BOOKMARKS_CHANGED_EVENT, sync);
    return () => window.removeEventListener(BOOKMARKS_CHANGED_EVENT, sync);
  }, [toolPath]);

  return (
    <Card
      sx={{
        height: '100%',
        position: 'relative',
        overflow: 'visible',
        '&:hover': {
          borderColor: accent.main,
          transform: 'translateY(-2px)',
          boxShadow:
            theme.palette.mode === 'dark'
              ? '0 10px 26px rgba(0, 0, 0, 0.36)'
              : '0 10px 24px rgba(22, 22, 20, 0.07)'
        },
        '&:hover [data-role="tool-card-arrow"]': {
          opacity: 1,
          transform: 'translateX(0)'
        },
        '&:hover [data-role="tool-card-bookmark"]': {
          opacity: 1
        }
      }}
    >
      <CardActionArea
        component={RouterLink}
        to={link}
        sx={{
          height: '100%',
          p: 2.25,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'flex-start',
          borderRadius: `${tokens.radius.md}px`
        }}
      >
        <Box
          sx={{
            width: '100%',
            display: 'flex',
            alignItems: 'flex-start',
            gap: 1.75
          }}
        >
          <Box
            aria-hidden
            sx={{
              width: 42,
              height: 42,
              flexShrink: 0,
              borderRadius: `${tokens.radius.sm}px`,
              display: 'grid',
              placeItems: 'center',
              bgcolor: accent.soft,
              color: accent.main,
              border: `1px solid ${accent.border}`
            }}
          >
            <Icon icon={icon} fontSize={22} />
          </Box>
          <Box sx={{ flex: 1, minWidth: 0, pr: 3 }}>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 0.75
              }}
            >
              <Typography
                variant="h4"
                component="h3"
                noWrap
                sx={{ color: 'text.primary', fontWeight: 650 }}
              >
                {title}
              </Typography>
              <ArrowForwardRoundedIcon
                data-role="tool-card-arrow"
                sx={{
                  fontSize: 15,
                  color: accent.main,
                  opacity: 0,
                  transform: 'translateX(-4px)',
                  transition: 'opacity 0.16s ease, transform 0.16s ease',
                  flexShrink: 0
                }}
              />
            </Box>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{
                mt: 0.65,
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden'
              }}
            >
              {description}
            </Typography>
          </Box>
        </Box>
      </CardActionArea>

      {/* Quick bookmark toggle */}
      <Tooltip
        title={
          bookmarked ? t('toolHeader.bookmarked') : t('toolHeader.bookmark')
        }
      >
        <IconButton
          data-role="tool-card-bookmark"
          size="small"
          aria-pressed={bookmarked}
          aria-label={t('toolHeader.bookmark')}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleBookmarked(toolPath);
          }}
          sx={{
            position: 'absolute',
            top: 10,
            right: 10,
            zIndex: 2,
            opacity: bookmarked ? 1 : 0,
            transition: 'opacity 0.15s ease, color 0.15s ease',
            color: bookmarked ? accent.main : 'text.disabled',
            '&:hover': { color: accent.main, bgcolor: accent.soft }
          }}
        >
          <Icon
            fontSize={18}
            icon={bookmarked ? 'mdi:bookmark' : 'mdi:bookmark-plus-outline'}
          />
        </IconButton>
      </Tooltip>
    </Card>
  );
}
