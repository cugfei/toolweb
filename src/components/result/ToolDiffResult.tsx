import { Box, Typography, CircularProgress, useTheme } from '@mui/material';
import InputHeader from '../InputHeader';
import ResultFooter from './ResultFooter';
import { useContext } from 'react';
import { CustomSnackBarContext } from '../../contexts/CustomSnackBarContext';
import { globalInputHeight } from '../../config/uiConfig';
import { useTranslation } from 'react-i18next';
import { stripAndDecodeHtml } from 'utils/string';
import DOMPurify from 'dompurify';
import { MONO_FONT_STACK, tokens } from 'config/muiConfig';

const DOMPURIFY_CONFIG = {
  ALLOWED_TAGS: ['div', 'span', 'br'],
  ALLOWED_ATTR: ['class']
};

export default function ToolDiffResult({
  title,
  value,
  loading,
  isHtml = false
}: {
  title?: string;
  value: string;
  loading?: boolean;
  isHtml?: boolean;
}) {
  const theme = useTheme();
  const { t } = useTranslation('translation');
  const { showSnackBar } = useContext(CustomSnackBarContext);

  const handleCopy = () => {
    const text = isHtml ? stripAndDecodeHtml(value) : value;
    navigator.clipboard
      .writeText(text)
      .then(() => showSnackBar(t('toolTextResult.copied'), 'success'))
      .catch((err) =>
        showSnackBar(t('toolTextResult.copyFailed', { error: err }), 'error')
      );
  };

  const handleDownload = () => {
    const mimeType = isHtml ? 'text/html' : 'text/plain';
    const blob = new Blob([value], { type: mimeType });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = isHtml ? 'diff-output.html' : 'diff-output.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => window.URL.revokeObjectURL(url), 100);
  };

  const sharedBoxSx = {
    p: 2,
    backgroundColor: 'background.paper',
    border: '1px solid',
    borderColor: 'divider',
    borderRadius: `${tokens.radius.md}px`,
    fontFamily: MONO_FONT_STACK,
    fontSize: 13.5,
    lineHeight: 1.65,
    whiteSpace: 'pre-wrap',
    wordBreak: 'break-word',
    minHeight: '265px'
  } as const;

  return (
    <Box>
      <InputHeader title={title ?? t('toolDiffResult.title')} />
      {loading ? (
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: globalInputHeight,
            borderRadius: `${tokens.radius.md}px`,
            border: '1px solid',
            borderColor: 'divider',
            bgcolor: 'background.paper'
          }}
        >
          <CircularProgress size={28} />
          <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
            {t('toolTextResult.loading')}
          </Typography>
        </Box>
      ) : isHtml ? (
        <Box
          sx={{
            ...sharedBoxSx,
            '& .diff-added': {
              backgroundColor:
                theme.palette.mode === 'dark'
                  ? 'rgba(74, 222, 128, 0.22)'
                  : 'rgba(21, 128, 61, 0.14)',
              color: theme.palette.text.primary,
              borderRadius: '3px',
              px: '2px'
            },
            '& .diff-removed': {
              backgroundColor:
                theme.palette.mode === 'dark'
                  ? 'rgba(248, 113, 113, 0.24)'
                  : 'rgba(197, 57, 41, 0.14)',
              color: theme.palette.text.primary,
              textDecoration: 'line-through',
              borderRadius: '3px',
              px: '2px'
            }
          }}
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(value, DOMPURIFY_CONFIG)
          }}
        />
      ) : (
        <Box sx={sharedBoxSx}>{value}</Box>
      )}
      <ResultFooter
        disabled={!value}
        handleCopy={handleCopy}
        handleDownload={handleDownload}
      />
    </Box>
  );
}
