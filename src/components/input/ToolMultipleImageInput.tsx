import React, { useRef } from 'react';
import { alpha, Box, IconButton, Tooltip, useTheme } from '@mui/material';
import Typography from '@mui/material/Typography';
import InputHeader from '../InputHeader';
import InputFooter from './InputFooter';
import ImageOutlinedIcon from '@mui/icons-material/ImageOutlined';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import CloudUploadOutlinedIcon from '@mui/icons-material/CloudUploadOutlined';
import { useTranslation } from 'react-i18next';
import { heicTo, isHeic } from 'heic-to';
import useFileDrop from '../../hooks/useFileDrop';
import { tokens } from 'config/muiConfig';

interface MultiImageInputComponentProps {
  accept: string[];
  title?: string;
  type: 'image';
  value: MultiImageInput[];
  onChange: (files: MultiImageInput[]) => void;
}

export interface MultiImageInput {
  file: File;
  order: number;
  preview?: string;
}

export default function ToolMultiImageInput({
  value,
  onChange,
  accept,
  title,
  type
}: MultiImageInputComponentProps) {
  const { t } = useTranslation();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const theme = useTheme();
  const { isDragging, dropHandlers, addFiles } = useFileDrop({
    accept,
    onFiles: async (acceptedFiles) => {
      const newFiles: MultiImageInput[] = await Promise.all(
        acceptedFiles.map(async (file, index) => {
          let processedFile = file;

          try {
            if (await isHeic(file)) {
              const convertedBlob = await heicTo({
                blob: file,
                type: 'image/jpeg'
              });

              processedFile = new File(
                [convertedBlob],
                file.name.replace(/\.[^/.]+$/, '') + '.jpg',
                { type: 'image/jpeg' }
              );
            }
          } catch (err) {
            console.warn('HEIC conversion failed:', file.name, err);
          }

          return {
            file: processedFile,
            order: value.length + index,
            preview: URL.createObjectURL(processedFile)
          };
        })
      );

      onChange([...value, ...newFiles]);
    }
  });

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = event.target.files;
    if (!files) return;

    await addFiles(files);

    event.target.value = '';
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  function handleClear() {
    value.forEach((f) => {
      if (f.preview) URL.revokeObjectURL(f.preview);
    });
    onChange([]);
  }

  function handleRemove(index: number) {
    const fileToRemove = value[index];
    if (fileToRemove?.preview) {
      URL.revokeObjectURL(fileToRemove.preview);
    }

    const updatedFiles = value.filter((_, i) => i !== index);
    onChange(updatedFiles);
  }

  return (
    <Box>
      <InputHeader
        title={
          title ||
          t('toolMultipleInput.inputTitle', {
            type: t(`fileTypes.${type}`, type)
          })
        }
      />
      <Box
        sx={{
          width: '100%',
          height: '300px',
          borderRadius: `${tokens.radius.md}px`,
          bgcolor: isDragging
            ? alpha(theme.palette.primary.main, 0.06)
            : 'background.paper',
          position: 'relative',
          overflow: 'hidden',
          border: value?.length
            ? `1px solid ${theme.palette.divider}`
            : `1.5px dashed ${
                isDragging ? theme.palette.primary.main : theme.palette.divider
              }`,
          transition: 'border-color 0.16s ease, background-color 0.16s ease',
          ...(!value?.length && {
            '&:hover': {
              borderColor: 'primary.main',
              bgcolor: alpha(theme.palette.primary.main, 0.03)
            }
          })
        }}
        {...dropHandlers}
      >
        <Box
          width="100%"
          height="100%"
          onClick={value?.length ? undefined : handleImportClick}
          sx={{
            overflowY: 'auto',
            p: value?.length ? 2 : 4,
            display: 'flex',
            flexDirection: value?.length ? 'row' : 'column',
            alignItems: value?.length ? 'flex-start' : 'center',
            alignContent: value?.length ? 'flex-start' : 'center',
            justifyContent: value?.length ? 'flex-start' : 'center',
            flexWrap: 'wrap',
            gap: 1.5,
            cursor: value?.length ? 'default' : 'pointer'
          }}
        >
          {value?.length ? (
            value.map((file, index) => (
              <Box
                key={`${file.file.name}-${index}`}
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  width: 122,
                  border: `1px solid ${theme.palette.divider}`,
                  borderRadius: `${tokens.radius.sm}px`,
                  p: 0.75,
                  bgcolor:
                    theme.palette.mode === 'dark'
                      ? tokens.surface.darkSubtle
                      : tokens.surface.lightSubtle,
                  position: 'relative'
                }}
              >
                {file.preview ? (
                  <Box
                    component="img"
                    src={file.preview}
                    alt={file.file.name}
                    sx={{
                      width: '100%',
                      height: 82,
                      objectFit: 'cover',
                      borderRadius: `${tokens.radius.xs}px`
                    }}
                  />
                ) : (
                  <Box
                    sx={{
                      width: '100%',
                      height: 82,
                      display: 'grid',
                      placeItems: 'center',
                      color: 'text.secondary'
                    }}
                  >
                    <ImageOutlinedIcon sx={{ fontSize: 32 }} />
                  </Box>
                )}
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 0.5,
                    mt: 0.75
                  }}
                >
                  <Tooltip title={file.file.name}>
                    <Typography variant="caption" noWrap sx={{ flex: 1 }}>
                      {file.file.name}
                    </Typography>
                  </Tooltip>
                  <IconButton
                    size="small"
                    aria-label={t('toolMultipleInput.deleteFile')}
                    onClick={() => handleRemove(index)}
                    sx={{ p: 0.25, color: 'text.secondary' }}
                  >
                    <CloseRoundedIcon sx={{ fontSize: 15 }} />
                  </IconButton>
                </Box>
              </Box>
            ))
          ) : (
            <>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: `${tokens.radius.md}px`,
                  display: 'grid',
                  placeItems: 'center',
                  bgcolor:
                    theme.palette.mode === 'dark'
                      ? tokens.surface.darkSubtle
                      : tokens.surface.lightSubtle,
                  color: isDragging ? 'primary.main' : 'text.secondary',
                  mb: 0.5
                }}
              >
                <CloudUploadOutlinedIcon sx={{ fontSize: 24 }} />
              </Box>
              <Typography
                variant="body1"
                fontWeight={600}
                color={isDragging ? 'primary.main' : 'text.primary'}
                align="center"
                sx={{ fontSize: 14.5 }}
              >
                {isDragging
                  ? t('toolMultipleInput.dropFilesHere')
                  : t('toolMultipleInput.selectFilesDescription')}
              </Typography>
            </>
          )}
        </Box>
      </Box>

      <InputFooter
        handleImport={handleImportClick}
        handleClear={value?.length ? handleClear : undefined}
      />
      <input
        ref={fileInputRef}
        style={{ display: 'none' }}
        type="file"
        accept={accept.join(',')}
        onChange={handleFileChange}
        multiple
      />
    </Box>
  );
}
