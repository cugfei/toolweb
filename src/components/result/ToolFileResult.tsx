import { Box, CircularProgress, Typography, useTheme } from '@mui/material';
import AutoAwesomeOutlinedIcon from '@mui/icons-material/AutoAwesomeOutlined';
import React, { useContext } from 'react';
import InputHeader from '../InputHeader';
import greyPattern from '@assets/grey-pattern.png';
import { globalInputHeight } from '../../config/uiConfig';
import ResultFooter from './ResultFooter';
import { CustomSnackBarContext } from '../../contexts/CustomSnackBarContext';
import { useTranslation } from 'react-i18next';
import { tokens } from 'config/muiConfig';

export default function ToolFileResult({
  title,
  value,
  extension,
  loading,
  loadingText
}: {
  title?: string;
  value: File | null;
  extension?: string;
  loading?: boolean;
  loadingText?: string;
}) {
  const { t } = useTranslation('translation');
  const [preview, setPreview] = React.useState<string | null>(null);
  const { showSnackBar } = useContext(CustomSnackBarContext);
  const theme = useTheme();

  React.useEffect(() => {
    if (value) {
      const objectUrl = URL.createObjectURL(value);
      setPreview(objectUrl);

      return () => URL.revokeObjectURL(objectUrl);
    } else {
      setPreview(null);
    }
  }, [value]);

  const handleCopy = () => {
    if (value) {
      const blob = new Blob([value], { type: value.type });
      const clipboardItem = new ClipboardItem({ [value.type]: blob });

      navigator.clipboard
        .write([clipboardItem])
        .then(() => showSnackBar(t('toolFileResult.copied'), 'success'))
        .catch((err) => {
          showSnackBar(t('toolFileResult.copyFailed', { error: err }), 'error');
        });
    }
  };

  const handleDownload = () => {
    if (value) {
      let filename: string = value.name;
      if (extension) {
        const parts = filename.split('.');
        if (parts.length > 1) {
          parts.pop();
          filename = `${parts.join('.')}.${extension}`;
        } else {
          filename = `${filename}.${extension}`;
        }
      }
      const blob = new Blob([value], { type: value.type });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    }
  };

  type SupportedFileType = 'image' | 'video' | 'audio' | 'pdf' | 'unknown';
  const getFileType = (): SupportedFileType => {
    if (!value) return 'unknown';
    if (value.type.startsWith('image/')) return 'image';
    if (value.type.startsWith('video/')) return 'video';
    if (value.type.startsWith('audio/')) return 'audio';
    if (value.type.startsWith('application/pdf')) return 'pdf';
    return 'unknown';
  };

  const fileType = getFileType();

  return (
    <Box>
      <InputHeader title={title || t('toolFileResult.result')} />
      <Box
        sx={{
          width: '100%',
          height: globalInputHeight,
          border: `1px solid ${theme.palette.divider}`,
          borderRadius: `${tokens.radius.md}px`,
          bgcolor: preview
            ? 'background.paper'
            : theme.palette.mode === 'dark'
              ? tokens.surface.darkSubtle
              : tokens.surface.lightSubtle,
          overflow: 'hidden'
        }}
      >
        {loading ? (
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%',
              gap: 1.5
            }}
          >
            <CircularProgress size={28} />
            <Typography variant="body2" color="text.secondary">
              {loadingText || t('toolFileResult.loading')}
            </Typography>
          </Box>
        ) : preview ? (
          <Box
            width="100%"
            height="100%"
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundImage:
                fileType === 'image' && theme.palette.mode !== 'dark'
                  ? `url(${greyPattern})`
                  : 'none'
            }}
          >
            {fileType === 'image' && (
              <img
                src={preview}
                alt="Result"
                style={{ maxWidth: '100%', maxHeight: globalInputHeight }}
              />
            )}
            {fileType === 'video' && (
              <video
                src={preview}
                controls
                style={{ maxWidth: '100%', maxHeight: globalInputHeight }}
              />
            )}
            {fileType === 'audio' && (
              <audio
                src={preview}
                controls
                style={{ width: '100%', maxWidth: '500px' }}
              />
            )}
            {fileType === 'pdf' && (
              <iframe
                src={preview}
                width="100%"
                height="100%"
                style={{ border: 'none' }}
              />
            )}
            {fileType === 'unknown' && (
              <Box sx={{ p: 3, textAlign: 'center' }}>
                <Typography variant="body2" color="text.secondary">
                  {t('toolFileResult.processedReady')}
                </Typography>
              </Box>
            )}
          </Box>
        ) : (
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%',
              px: 4,
              textAlign: 'center',
              gap: 1.25
            }}
          >
            <AutoAwesomeOutlinedIcon
              sx={{ fontSize: 28, color: 'text.disabled' }}
            />
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ maxWidth: 280 }}
            >
              {t('toolFileResult.emptyHint')}
            </Typography>
          </Box>
        )}
      </Box>
      <ResultFooter
        disabled={!value}
        handleCopy={handleCopy}
        handleDownload={handleDownload}
        hideCopy={
          fileType === 'video' || fileType === 'audio' || fileType === 'pdf'
        }
      />
    </Box>
  );
}
