import {
  Box,
  CircularProgress,
  Typography,
  useTheme,
  Button
} from '@mui/material';
import AutoAwesomeOutlinedIcon from '@mui/icons-material/AutoAwesomeOutlined';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import InputHeader from '../InputHeader';
import greyPattern from '@assets/grey-pattern.png';
import { globalInputHeight } from '../../config/uiConfig';
import ResultFooter from './ResultFooter';
import { useTranslation } from 'react-i18next';
import React, { useEffect, useState } from 'react';
import { tokens } from 'config/muiConfig';

export default function ToolMultiFileResult({
  title,
  value,
  zipFile,
  loading,
  loadingText
}: {
  title?: string;
  value: File[];
  zipFile?: File | null;
  loading?: boolean;
  loadingText?: string;
}) {
  const { t } = useTranslation('translation');
  const theme = useTheme();
  const [previews, setPreviews] = useState<string[]>([]);

  useEffect(() => {
    const urls = value.map((file) => URL.createObjectURL(file));
    setPreviews(urls);
    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [value]);

  const getFileType = (
    file: File
  ): 'image' | 'video' | 'audio' | 'pdf' | 'unknown' => {
    if (file.type.startsWith('image/')) return 'image';
    if (file.type.startsWith('video/')) return 'video';
    if (file.type.startsWith('audio/')) return 'audio';
    if (file.type.startsWith('application/pdf')) return 'pdf';
    return 'unknown';
  };

  const handleDownload = (file: File) => {
    const url = URL.createObjectURL(file);
    const a = document.createElement('a');
    a.href = url;
    a.download = file.name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <Box>
      <InputHeader title={title || t('toolMultiFileResult.result')} />
      <Box
        sx={{
          width: '100%',
          height: globalInputHeight,
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
          border: `1px solid ${theme.palette.divider}`,
          borderRadius: `${tokens.radius.md}px`,
          bgcolor:
            value.length > 0
              ? 'background.paper'
              : theme.palette.mode === 'dark'
                ? tokens.surface.darkSubtle
                : tokens.surface.lightSubtle,
          alignItems: 'center',
          justifyContent: value.length > 0 ? 'flex-start' : 'center',
          p: 2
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
              {loadingText || t('toolMultiFileResult.loading')}
            </Typography>
          </Box>
        ) : value.length > 0 ? (
          value.map((file, idx) => {
            const preview = previews[idx];
            const fileType = getFileType(file);

            return (
              <Box
                key={`${file.name}-${idx}`}
                sx={{
                  width: '100%',
                  backgroundImage:
                    fileType === 'image' && theme.palette.mode !== 'dark'
                      ? `url(${greyPattern})`
                      : 'none',
                  p: 1.5,
                  border: `1px solid ${theme.palette.divider}`,
                  borderRadius: `${tokens.radius.sm}px`,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 1
                }}
              >
                {preview && fileType === 'image' && (
                  <img
                    src={preview}
                    alt={`Preview ${idx}`}
                    style={{ maxWidth: '100%', maxHeight: 220 }}
                  />
                )}
                {preview && fileType === 'video' && (
                  <video src={preview} controls style={{ maxWidth: '100%' }} />
                )}
                {preview && fileType === 'audio' && (
                  <audio src={preview} controls style={{ width: '100%' }} />
                )}
                {preview && fileType === 'pdf' && (
                  <iframe
                    src={preview}
                    width="100%"
                    height="240px"
                    style={{ border: 'none' }}
                  />
                )}
                {fileType === 'unknown' && (
                  <Typography variant="body2" color="text.secondary">
                    {t('toolMultiFileResult.fileReady')}
                  </Typography>
                )}
                <Button
                  onClick={() => handleDownload(file)}
                  size="small"
                  variant="outlined"
                  startIcon={<DownloadRoundedIcon fontSize="small" />}
                >
                  {t('toolMultiFileResult.downloadOne', { name: file.name })}
                </Button>
              </Box>
            );
          })
        ) : (
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: 1.25,
              px: 3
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
              {t('toolMultiFileResult.emptyHint')}
            </Typography>
          </Box>
        )}
      </Box>
      <ResultFooter
        downloadLabel={t('toolMultiFileResult.downloadAllZip')}
        hideCopy
        disabled={!zipFile}
        handleDownload={() => zipFile && handleDownload(zipFile)}
      />
    </Box>
  );
}
