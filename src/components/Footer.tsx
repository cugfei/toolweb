import { Box, Stack, Typography, useTheme } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { SITE } from 'config/site';

const isMac =
  typeof navigator !== 'undefined' &&
  /Mac|iPhone|iPad/.test(navigator.platform);
const shortcutLabel = isMac ? '⌘K' : 'Ctrl+K';

export default function Footer() {
  const { t, i18n } = useTranslation('translation');
  const theme = useTheme();
  const brandName = i18n.language.startsWith('zh') ? SITE.name : SITE.nameEn;

  return (
    <Box
      component="footer"
      sx={{
        mt: 'auto',
        borderTop: `1px solid ${theme.palette.divider}`,
        bgcolor: 'background.paper'
      }}
    >
      <Box
        sx={{
          mx: 'auto',
          maxWidth: 1180,
          px: { xs: 2, md: 4 },
          py: 3,
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          alignItems: { xs: 'flex-start', md: 'center' },
          justifyContent: 'space-between',
          gap: 2
        }}
      >
        <Stack direction="row" spacing={1} alignItems="center">
          <LockOutlinedIcon sx={{ fontSize: 15, color: 'success.main' }} />
          <Typography variant="body2" color="text.secondary">
            <Box
              component="strong"
              sx={{ color: 'text.primary', fontWeight: 600, mr: 1 }}
            >
              {brandName}
            </Box>
            {t('footer.privacyNote')}
          </Typography>
        </Stack>

        <Stack
          direction="row"
          spacing={2.5}
          alignItems="center"
          sx={{ flexWrap: 'wrap' }}
        >
          <Typography
            variant="caption"
            color="text.disabled"
            sx={{ display: { xs: 'none', sm: 'inline' } }}
          >
            {t('footer.shortcutTip', { shortcut: shortcutLabel })}
          </Typography>
          <Stack direction="row" spacing={2}>
            {[
              { to: '/categories/pdf', label: t('categories.pdf.title') },
              {
                to: '/categories/image-generic',
                label: t('categories.image-generic.title')
              },
              { to: '/categories/string', label: t('categories.string.title') },
              { to: '/categories/audio', label: t('categories.audio.title') }
            ].map((item) => (
              <Typography
                key={item.to}
                component={RouterLink}
                to={item.to}
                variant="body2"
                sx={{
                  color: 'text.secondary',
                  fontSize: 13,
                  '&:hover': { color: 'primary.main' }
                }}
              >
                {item.label}
              </Typography>
            ))}
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
}
