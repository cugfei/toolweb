import { alpha, Box, useTheme } from '@mui/material';
import { Helmet } from 'react-helmet';
import Hero from 'components/Hero';
import Categories from './Categories';
import { SITE } from 'config/site';

export default function Home() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const dotColor = isDark ? alpha('#FFFFFF', 0.08) : alpha('#161614', 0.09);

  return (
    <Box
      component="main"
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        width: '100%',
        pb: { xs: 8, md: 12 }
      }}
    >
      <Helmet>
        <title>{SITE.name}</title>
        <meta name="description" content={SITE.description} />
      </Helmet>

      {/* Architectural Hero Surface with subtle fading dot grid */}
      <Box
        sx={{
          width: '100%',
          position: 'relative',
          overflow: 'visible',
          pt: { xs: 5, md: 8 },
          pb: { xs: 5, md: 7 },
          px: { xs: 2, md: 4 },
          borderBottom: `1px solid ${theme.palette.divider}`,
          backgroundImage: `radial-gradient(${dotColor} 1px, transparent 1px)`,
          backgroundSize: '22px 22px',
          '&::before': {
            content: '""',
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            background: isDark
              ? `radial-gradient(ellipse 75% 75% at 50% 0%, ${alpha(
                  '#2152D4',
                  0.14
                )} 0%, transparent 70%)`
              : `radial-gradient(ellipse 75% 75% at 50% 0%, ${alpha(
                  '#2152D4',
                  0.06
                )} 0%, transparent 70%)`
          }
        }}
      >
        <Hero />
      </Box>

      {/* Main Directory Canvas */}
      <Box
        sx={{
          width: '100%',
          px: { xs: 2, md: 4 }
        }}
      >
        <Categories />
      </Box>
    </Box>
  );
}
