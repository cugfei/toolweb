import { Box, Grid, Typography } from '@mui/material';
import ToolCard from './ToolCard';
import type { IconifyIcon } from '@iconify/react/dist/offline';

export interface ToolCardProps {
  title: string;
  description: string;
  link: string;
  icon: IconifyIcon | string;
  categoryType?: string;
}

interface AllToolsProps {
  title: string;
  toolCards: ToolCardProps[];
}

export default function AllTools({ title, toolCards }: AllToolsProps) {
  if (toolCards.length === 0) return null;
  return (
    <Box component="section" sx={{ mt: 7, mb: 4 }}>
      <Typography variant="h2" sx={{ mb: 2.5 }}>
        {title}
      </Typography>
      <Grid container spacing={2}>
        {toolCards.map((card) => (
          <Grid item xs={12} sm={6} lg={4} key={card.link}>
            <ToolCard {...card} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
