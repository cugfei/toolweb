import Typography from '@mui/material/Typography';
import React, { ReactNode } from 'react';
import Grid from '@mui/material/Grid';

export interface ToolOptionGroup {
  title: string;
  component: ReactNode;
}

export default function ToolOptionGroups({
  groups,
  vertical
}: {
  groups: ToolOptionGroup[];
  vertical?: boolean;
}) {
  const mdCols = vertical
    ? 12
    : groups.length === 1
      ? 12
      : groups.length === 2
        ? 6
        : 4;

  return (
    <Grid container spacing={3}>
      {groups.map((group) => (
        <Grid item xs={12} md={mdCols} key={group.title}>
          <Typography
            variant="subtitle2"
            sx={{
              mb: 1.5,
              fontSize: 13.5,
              fontWeight: 700,
              color: 'text.primary'
            }}
          >
            {group.title}
          </Typography>
          {group.component}
        </Grid>
      ))}
    </Grid>
  );
}
