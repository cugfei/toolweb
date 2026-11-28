import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  Stack,
  Typography,
  useTheme
} from '@mui/material';
import ArrowDownwardRoundedIcon from '@mui/icons-material/ArrowDownwardRounded';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import { useTranslation } from 'react-i18next';
import ExampleOptions from './ExampleOptions';
import { GetGroupsType } from '@components/options/ToolOptions';
import { MONO_FONT_STACK, tokens } from 'config/muiConfig';

export interface ExampleCardProps<T> {
  title: string;
  description: string;
  sampleText?: string;
  sampleResult: string;
  sampleOptions: T;
  changeInputResult: (newInput: string | undefined, newOptions: T) => void;
  getGroups: GetGroupsType<T> | null;
}

const Sample = ({ label, value }: { label: string; value: string }) => {
  const theme = useTheme();
  return (
    <Box
      sx={{
        p: 1.35,
        borderRadius: `${tokens.radius.sm}px`,
        border: `1px solid ${theme.palette.divider}`,
        bgcolor:
          theme.palette.mode === 'dark'
            ? tokens.surface.darkSubtle
            : tokens.surface.lightSubtle,
        fontFamily: MONO_FONT_STACK,
        fontSize: 12.5,
        lineHeight: 1.55,
        whiteSpace: 'pre-wrap',
        wordBreak: 'break-word',
        maxHeight: 120,
        overflow: 'auto'
      }}
    >
      <Box
        component="span"
        sx={{
          display: 'inline-block',
          fontSize: 11,
          fontWeight: 700,
          color: 'text.secondary',
          mr: 1,
          fontFamily: theme.typography.fontFamily
        }}
      >
        {label}
      </Box>
      {value}
    </Box>
  );
};

export default function ExampleCard<T>({
  title,
  description,
  sampleText,
  sampleResult,
  sampleOptions,
  changeInputResult,
  getGroups
}: ExampleCardProps<T>) {
  const { t } = useTranslation('translation');
  return (
    <Card
      sx={{
        height: '100%',
        '&:hover': {
          borderColor: 'primary.main',
          transform: 'translateY(-2px)'
        }
      }}
    >
      <CardActionArea
        onClick={() => changeInputResult(sampleText, sampleOptions)}
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'stretch',
          justifyContent: 'flex-start',
          p: 2.25
        }}
      >
        <CardContent sx={{ p: 0, width: '100%' }}>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="flex-start"
            spacing={1}
          >
            <Typography variant="h4" component="h3" sx={{ fontWeight: 700 }}>
              {title}
            </Typography>
            <Box
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 0.25,
                px: 0.9,
                py: 0.25,
                borderRadius: 999,
                bgcolor: 'action.selected',
                color: 'primary.main',
                fontSize: 11.5,
                fontWeight: 600,
                flexShrink: 0
              }}
            >
              <PlayArrowRoundedIcon sx={{ fontSize: 14 }} />
              <span>{t('toolExamples.tryLabel')}</span>
            </Box>
          </Stack>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.65 }}>
            {description}
          </Typography>
          <Stack spacing={1} sx={{ mt: 2 }} alignItems="stretch">
            {sampleText && (
              <Sample label={t('toolExamples.inputLabel')} value={sampleText} />
            )}
            {sampleText && (
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  color: 'text.disabled'
                }}
              >
                <ArrowDownwardRoundedIcon sx={{ fontSize: 16 }} />
              </Box>
            )}
            <Sample
              label={t('toolExamples.resultLabel')}
              value={sampleResult}
            />
            {getGroups && (
              <ExampleOptions options={sampleOptions} getGroups={getGroups} />
            )}
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
