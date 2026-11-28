import { Divider } from '@mui/material';
import React from 'react';

type SeparatorProps = {
  backgroundColor?: string;
  margin?: string;
};

export default function Separator({ margin = '36px' }: SeparatorProps) {
  return (
    <Divider
      orientation="horizontal"
      variant="fullWidth"
      sx={{
        marginTop: margin,
        marginBottom: margin
      }}
    />
  );
}
