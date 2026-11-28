import { useRef } from 'react';
import { alpha, Box, IconButton, Tooltip, useTheme } from '@mui/material';
import Typography from '@mui/material/Typography';
import InputHeader from '../InputHeader';
import InputFooter from './InputFooter';
import ClearIcon from '@mui/icons-material/Clear';
import PictureAsPdfOutlinedIcon from '@mui/icons-material/PictureAsPdfOutlined';
import CloudUploadOutlinedIcon from '@mui/icons-material/CloudUploadOutlined';
import { useTranslation } from 'react-i18next';
import useFileDrop from '../../hooks/useFileDrop';
import { getCategoryAccent, tokens } from 'config/muiConfig';

interface MultiPdfInputComponentProps {
  accept: string[];
  title?: string;
  type: 'pdf';
  value: MultiPdfInput[];
  onChange: (file: MultiPdfInput[]) => void;
}

export interface MultiPdfInput {
  file: File;
  order: number;
}

export default function ToolMultiFileInput({
  value,
  onChange,
  accept,
  title,
  type
}: MultiPdfInputComponentProps) {
  const { t } = useTranslation();
  const theme = useTheme();
  const accent = getCategoryAccent('pdf', theme.palette.mode);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { isDragging, dropHandlers, addFiles } = useFileDrop({
    accept,
    onFiles: (files) =>
      onChange([
        ...value,
        ...files.map((file, index) => ({ file, order: value.length + index }))
      ])
  });

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (event.target.files) await addFiles(event.target.files);
    event.target.value = '';
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  function handleClear() {
    onChange([]);
  }

  return (
    <Box>
      <InputHeader
        title={
          title ||
          t('toolMultipleInput.inputTitle', {
            type: t(`fileTypes.${type}`, type.toUpperCase())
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
            flexDirection: value?.length ? 'column' : 'column',
            alignItems: value?.length ? 'stretch' : 'center',
            justifyContent: value?.length ? 'flex-start' : 'center',
            gap: 1,
            cursor: value?.length ? 'default' : 'pointer'
          }}
        >
          {value?.length ? (
            value.map((file, index) => (
              <Box
                key={`${file.file.name}-${index}`}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 1.5,
                  px: 1.5,
                  py: 1,
                  border: `1px solid ${theme.palette.divider}`,
                  borderRadius: `${tokens.radius.sm}px`,
                  bgcolor:
                    theme.palette.mode === 'dark'
                      ? tokens.surface.darkSubtle
                      : tokens.surface.lightSubtle
                }}
              >
                <Tooltip title={file.file.name}>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1.25,
                      minWidth: 0,
                      flex: 1
                    }}
                  >
                    <Box
                      sx={{
                        width: 28,
                        height: 28,
                        borderRadius: `${tokens.radius.xs}px`,
                        display: 'grid',
                        placeItems: 'center',
                        bgcolor: accent.soft,
                        color: accent.main,
                        flexShrink: 0
                      }}
                    >
                      <PictureAsPdfOutlinedIcon sx={{ fontSize: 17 }} />
                    </Box>
                    <Typography
                      variant="body2"
                      fontWeight={600}
                      noWrap
                      sx={{ flex: 1 }}
                    >
                      {file.file.name}
                    </Typography>
                  </Box>
                </Tooltip>
                <Tooltip title={t('toolMultipleInput.deleteFile')}>
                  <IconButton
                    size="small"
                    aria-label={t('toolMultipleInput.deleteFile')}
                    onClick={() => {
                      const updatedFiles = value.filter((_, i) => i !== index);
                      onChange(updatedFiles);
                    }}
                    sx={{ color: 'text.secondary' }}
                  >
                    <ClearIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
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
        multiple={true}
      />
    </Box>
  );
}
