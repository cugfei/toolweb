import { Box, Button, Typography, useTheme } from '@mui/material';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { useTranslation } from 'react-i18next';
import { SITE } from 'config/site';
import { tokens } from 'config/muiConfig';

export default function NotFound() {
  const { t } = useTranslation('translation');
  const theme = useTheme();
  return (
    <Box
      component="main"
      sx={{
        flex: 1,
        minHeight: '60vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        px: 2,
        py: 8
      }}
    >
      <Helmet>
        <title>{`${t('notFound.title')} - ${SITE.name}`}</title>
      </Helmet>
      <Box
        sx={{
          px: 2.5,
          py: 0.75,
          borderRadius: 999,
          border: `1px solid ${theme.palette.divider}`,
          bgcolor: 'background.paper',
          color: 'primary.main',
          fontWeight: 800,
          fontSize: 14,
          letterSpacing: '0.12em',
          mb: 2.5
        }}
      >
        ERROR 404
      </Box>
      <Typography
        variant="h1"
        sx={{ fontSize: { xs: 28, md: 36 }, fontWeight: 800 }}
      >
        {t('notFound.title')}
      </Typography>
      <Typography
        variant="body1"
        color="text.secondary"
        sx={{ mt: 1.25, maxWidth: 420 }}
      >
        {t('notFound.description')}
      </Typography>
      <Button
        component={Link}
        to="/"
        variant="contained"
        startIcon={<ArrowBackRoundedIcon />}
        sx={{
          mt: 4,
          px: 3,
          py: 1.1,
          borderRadius: `${tokens.radius.sm}px`
        }}
      >
        {t('notFound.backHome')}
      </Button>
    </Box>
  );
}
