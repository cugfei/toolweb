import { Stack } from '@mui/material';
import Button from '@mui/material/Button';
import UploadFileOutlinedIcon from '@mui/icons-material/UploadFileOutlined';
import ContentCopyOutlinedIcon from '@mui/icons-material/ContentCopyOutlined';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import { useTranslation } from 'react-i18next';

export default function InputFooter({
  handleImport,
  handleCopy,
  handleClear
}: {
  handleImport: () => void;
  handleCopy?: () => void;
  handleClear?: () => void;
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
        variant="outlined"
        onClick={handleImport}
        startIcon={<UploadFileOutlinedIcon fontSize="small" />}
        sx={{ bgcolor: 'background.paper', color: 'text.primary' }}
      >
        {t('inputFooter.importFromFile')}
      </Button>
      {handleCopy && (
        <Button
          size="small"
          variant="outlined"
          onClick={handleCopy}
          startIcon={<ContentCopyOutlinedIcon fontSize="small" />}
          sx={{ bgcolor: 'background.paper', color: 'text.secondary' }}
        >
          {t('inputFooter.copyToClipboard')}
        </Button>
      )}
      {handleClear && (
        <Button
          size="small"
          variant="text"
          color="error"
          onClick={handleClear}
          startIcon={<DeleteOutlineRoundedIcon fontSize="small" />}
        >
          {t('inputFooter.clear')}
        </Button>
      )}
    </Stack>
  );
}
