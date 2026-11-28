import React from 'react';
import { Breadcrumbs, Link as MuiLink, Typography } from '@mui/material';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import { Link as RouterLink } from 'react-router-dom';

interface BreadcrumbItem {
  title: string;
  link?: string;
}

interface BreadcrumbComponentProps {
  items: BreadcrumbItem[];
}

const ToolBreadcrumb: React.FC<BreadcrumbComponentProps> = ({ items }) => {
  return (
    <Breadcrumbs
      separator={
        <NavigateNextIcon sx={{ fontSize: 16, color: 'text.disabled' }} />
      }
      sx={{ fontSize: 13 }}
    >
      {items.map((item, index) => {
        if (index === items.length - 1 || !item.link) {
          return (
            <Typography
              key={index}
              variant="body2"
              sx={{ color: 'text.primary', fontWeight: 600, fontSize: 13 }}
            >
              {item.title}
            </Typography>
          );
        }
        return (
          <MuiLink
            key={index}
            component={RouterLink}
            to={item.link}
            underline="hover"
            sx={{
              color: 'text.secondary',
              fontSize: 13,
              fontWeight: 500,
              '&:hover': { color: 'primary.main' }
            }}
          >
            {item.title}
          </MuiLink>
        );
      })}
    </Breadcrumbs>
  );
};

export default ToolBreadcrumb;
