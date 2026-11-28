import { Stack } from '@mui/material';
import Button from '@mui/material/Button';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import ContentCopyOutlinedIcon from '@mui/icons-material/ContentCopyOutlined';
import React from 'react';
import { useTranslation } from 'react-i18next';

export default function ResultFooter({
  handleDownload,
  handleCopy,
  disabled,
  hideCopy,
  downloadLabel
}: {
  handleDownload: () => void;
  handleCopy?: () => void;
  disabled?: boolean;
  hideCopy?: boolean;
  downloadLabel?: string;
}) {
  const { t } = useTranslation();
  return (
    <Stack
      mt={1.5}
      direction="row"
      spacing={1}
      sx={{ flexWrap: 'wrap', rowGap: 1 }}
    >
      <Button
        size="small"
        variant="contained"
        disabled={disabled}
        onClick={handleDownload}
        startIcon={<DownloadRoundedIcon fontSize="small" />}
      >
        {downloadLabel || t('resultFooter.download')}
      </Button>
      {!hideCopy && (
        <Button
          size="small"
          variant="outlined"
          disabled={disabled}
          onClick={handleCopy}
          startIcon={<ContentCopyOutlinedIcon fontSize="small" />}
          sx={{ bgcolor: 'background.paper', color: 'text.primary' }}
        >
          {t('resultFooter.copy')}
        </Button>
      )}
    </Stack>
  );
}
