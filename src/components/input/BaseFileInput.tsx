import React, { ReactNode, useContext, useEffect, useState } from 'react';
import { alpha, Box, Typography, useTheme } from '@mui/material';
import CloudUploadOutlinedIcon from '@mui/icons-material/CloudUploadOutlined';
import InputHeader from '../InputHeader';
import InputFooter from './InputFooter';
import {
  BaseFileInputProps,
  createObjectURL,
  revokeObjectURL
} from './file-input-utils';
import { globalInputHeight } from '../../config/uiConfig';
import { CustomSnackBarContext } from '../../contexts/CustomSnackBarContext';
import greyPattern from '@assets/grey-pattern.png';
import { isArray } from 'lodash';
import { useTranslation } from 'react-i18next';
import { tokens } from 'config/muiConfig';

interface BaseFileInputComponentProps extends BaseFileInputProps {
  children: (props: { preview: string | undefined }) => ReactNode;
  type: 'image' | 'video' | 'audio' | 'pdf';
}

export default function BaseFileInput({
  value,
  onChange,
  accept,
  title,
  children,
  type
}: BaseFileInputComponentProps) {
  const { t } = useTranslation('translation');
  const [preview, setPreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const theme = useTheme();
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const { showSnackBar } = useContext(CustomSnackBarContext);

  const fileTypeLabel = t(`fileTypes.${type}`, type);

  useEffect(() => {
    if (value) {
      try {
        const objectUrl = createObjectURL(value);
        setPreview(objectUrl);
        return () => revokeObjectURL(objectUrl);
      } catch (error) {
        console.error('Error previewing file:', error);
      }
    } else setPreview(null);
  }, [value]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) onChange(file);
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleCopy = () => {
    if (isArray(value)) {
      const blob = new Blob([value[0]], { type: value[0].type });
      const clipboardItem = new ClipboardItem({ [value[0].type]: blob });

      navigator.clipboard
        .write([clipboardItem])
        .then(() => showSnackBar(t('baseFileInput.fileCopied'), 'success'))
        .catch((err) => {
          showSnackBar(t('baseFileInput.copyFailed', { error: err }), 'error');
        });
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);

    if (event.dataTransfer.files && event.dataTransfer.files.length > 0) {
      const file = event.dataTransfer.files[0];

      const isAcceptable = accept.some((acceptType) => {
        if (acceptType.endsWith('/*')) {
          const category = acceptType.split('/')[0];
          return file.type.startsWith(category);
        }
        return acceptType === file.type;
      });

      if (isAcceptable) {
        onChange(file);
      } else {
        showSnackBar(t('toolMultipleInput.invalidFileType'), 'error');
      }
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
  };

  const handleDragEnter = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
  };

  const handleClear = () => {
    onChange(null);
    setPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  useEffect(() => {
    const handlePaste = (event: ClipboardEvent) => {
      const clipboardItems = event.clipboardData?.items ?? [];
      const item = clipboardItems[0];
      if (
        item &&
        (item.type.includes('image') || item.type.includes('video'))
      ) {
        const file = item.getAsFile();
        if (file) onChange(file);
      }
    };
    window.addEventListener('paste', handlePaste);

    return () => {
      window.removeEventListener('paste', handlePaste);
    };
  }, [onChange]);

  return (
    <Box>
      <InputHeader
        title={
          title ||
          t('toolMultipleInput.inputTitle', {
            type: fileTypeLabel
          })
        }
      />
      <Box
        sx={{
          width: '100%',
          height: globalInputHeight,
          borderRadius: `${tokens.radius.md}px`,
          bgcolor: isDragging
            ? alpha(theme.palette.primary.main, 0.06)
            : 'background.paper',
          position: 'relative',
          overflow: 'hidden',
          border: preview
            ? `1px solid ${theme.palette.divider}`
            : `1.5px dashed ${
                isDragging ? theme.palette.primary.main : theme.palette.divider
              }`,
          transition: 'border-color 0.16s ease, background-color 0.16s ease',
          ...(!preview && {
            '&:hover': {
              borderColor: 'primary.main',
              bgcolor: alpha(theme.palette.primary.main, 0.03)
            }
          })
        }}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
      >
        {preview ? (
          <Box
            width="100%"
            height="100%"
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundImage:
                theme.palette.mode === 'dark' ? 'none' : `url(${greyPattern})`,
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            {children({ preview })}
          </Box>
        ) : (
          <Box
            onClick={handleImportClick}
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              p: 4,
              height: '100%',
              cursor: 'pointer',
              textAlign: 'center',
              gap: 1.5
            }}
          >
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: `${tokens.radius.md}px`,
                display: 'grid',
                placeItems: 'center',
                bgcolor: isDragging
                  ? alpha(theme.palette.primary.main, 0.14)
                  : theme.palette.mode === 'dark'
                    ? tokens.surface.darkSubtle
                    : tokens.surface.lightSubtle,
                color: isDragging ? 'primary.main' : 'text.secondary',
                transition: 'all 0.15s ease'
              }}
            >
              <CloudUploadOutlinedIcon sx={{ fontSize: 24 }} />
            </Box>
            {isDragging ? (
              <Typography
                color="primary.main"
                variant="subtitle1"
                fontWeight={600}
              >
                {t('baseFileInput.dropFileHere', { type: fileTypeLabel })}
              </Typography>
            ) : (
              <Box>
                <Typography
                  variant="body1"
                  fontWeight={600}
                  color="text.primary"
                  sx={{ fontSize: 14.5 }}
                >
                  {t('baseFileInput.selectFileDescription', {
                    type: fileTypeLabel
                  })}
                </Typography>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ mt: 0.5, display: 'block' }}
                >
                  {t('baseFileInput.pasteHint')}
                </Typography>
              </Box>
            )}
          </Box>
        )}
      </Box>
      <InputFooter
        handleCopy={handleCopy}
        handleImport={handleImportClick}
        handleClear={value ? handleClear : undefined}
      />
      <input
        ref={fileInputRef}
        style={{ display: 'none' }}
        type="file"
        accept={accept.join(',')}
        onChange={handleFileChange}
        multiple={false}
      />
    </Box>
  );
}
