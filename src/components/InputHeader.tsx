import { Box, Typography } from '@mui/material';
import React from 'react';

export default function InputHeader({ title }: { title: string }) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        mb: 1.25
      }}
    >
      <Box
        sx={{
          width: 6,
          height: 6,
          borderRadius: '50%',
          bgcolor: 'primary.main',
          flexShrink: 0
        }}
      />
      <Typography
        component="h2"
        variant="subtitle1"
        sx={{
          fontSize: 14.5,
          fontWeight: 700,
          color: 'text.primary',
          letterSpacing: '0.01em'
        }}
      >
        {title}
      </Typography>
    </Box>
  );
}
