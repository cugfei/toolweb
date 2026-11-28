import { Box, Stack, Typography, useTheme } from '@mui/material';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { tokens } from 'config/muiConfig';

interface ExampleProps {
  title: string;
  description: string;
}

export default function ToolInfo({ title, description }: ExampleProps) {
  const theme = useTheme();
  return (
    <Box
      sx={{
        mt: 4,
        p: { xs: 2.25, md: 3 },
        borderRadius: `${tokens.radius.md}px`,
        border: `1px solid ${theme.palette.divider}`,
        bgcolor:
          theme.palette.mode === 'dark'
            ? tokens.surface.darkSubtle
            : tokens.surface.lightSubtle
      }}
    >
      <Stack direction="row" spacing={1.5} alignItems="flex-start">
        <InfoOutlinedIcon
          sx={{ fontSize: 20, color: 'primary.main', mt: 0.25, flexShrink: 0 }}
        />
        <Box>
          <Typography
            variant="h4"
            sx={{ fontWeight: 700, color: 'text.primary', mb: 0.75 }}
          >
            {title}
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ fontSize: 14, lineHeight: 1.7 }}
          >
            {description}
          </Typography>
        </Box>
      </Stack>
    </Box>
  );
}
