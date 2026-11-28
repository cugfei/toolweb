import { Box } from '@mui/material';
import React, { ReactNode } from 'react';
import { Helmet } from 'react-helmet';
import ToolHeader from './ToolHeader';
import AllTools from './allTools/AllTools';
import { getToolsByCategory } from '@tools/index';
import type { IconifyIcon } from '@iconify/react/dist/offline';

import { useTranslation } from 'react-i18next';
import { ToolCategory } from '@tools/defineTool';
import { FullI18nKey, validNamespaces } from '../i18n';
import { SITE } from 'config/site';

export default function ToolLayout({
  children,
  icon,
  i18n,
  type,
  fullPath
}: {
  icon?: IconifyIcon | string;
  type: ToolCategory;
  fullPath: string;
  children: ReactNode;
  i18n: {
    name: FullI18nKey;
    description: FullI18nKey;
    shortDescription: FullI18nKey;
  };
}) {
  const { t } = useTranslation(validNamespaces);

  const toolTitle: string = t(i18n.name);
  const toolDescription: string = t(i18n.description);

  const category = getToolsByCategory([], t).find((item) => item.type === type);
  const otherCategoryTools = (category?.tools ?? [])
    .filter((tool) => t(tool.name) !== toolTitle)
    .map((tool) => ({
      title: String(t(tool.name)),
      description: String(t(tool.shortDescription)),
      link: '/' + tool.path,
      icon: tool.icon,
      categoryType: type
    }));

  return (
    <Box
      component="main"
      sx={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        px: { xs: 2, md: 4 },
        pb: 8
      }}
    >
      <Helmet>
        <title>{`${toolTitle} - ${SITE.name}`}</title>
        <meta name="description" content={toolDescription} />
      </Helmet>
      <Box sx={{ width: '100%', maxWidth: 1180 }}>
        <ToolHeader
          title={toolTitle}
          description={toolDescription}
          icon={icon}
          type={type}
          path={fullPath}
        />
        {children}
        {category && (
          <AllTools
            title={t('translation:toolLayout.allToolsTitle', {
              type: category.title
            })}
            toolCards={otherCategoryTools}
          />
        )}
      </Box>
    </Box>
  );
}
