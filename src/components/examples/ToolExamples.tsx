import { Box, Grid, Typography } from '@mui/material';
import ExampleCard, { ExampleCardProps } from './ExampleCard';
import React from 'react';
import { GetGroupsType } from '@components/options/ToolOptions';
import { useFormikContext } from 'formik';
import { useTranslation } from 'react-i18next';

export type CardExampleType<T> = Omit<
  ExampleCardProps<T>,
  'getGroups' | 'changeInputResult'
>;

export interface ExampleProps<T> {
  title: string;
  subtitle?: string;
  exampleCards: CardExampleType<T>[];
  getGroups: GetGroupsType<T> | null;
  setInput?: React.Dispatch<React.SetStateAction<any>>;
}

export default function ToolExamples<T>({
  title,
  subtitle,
  exampleCards,
  getGroups,
  setInput
}: ExampleProps<T>) {
  const { t } = useTranslation('translation');
  const { setValues } = useFormikContext<T>();

  function changeInputResult(newInput: string | undefined, newOptions: T) {
    setInput?.(newInput);
    setValues(newOptions);
    document.getElementById('tool')?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <Box id="examples" component="section" sx={{ mt: 4, mb: 6 }}>
      <Box sx={{ mb: 2.5 }}>
        <Typography variant="h2">
          {t('toolExamples.title', { title })}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          {subtitle ?? t('toolExamples.subtitle')}
        </Typography>
      </Box>

      <Grid container spacing={2}>
        {exampleCards.map((card, index) => (
          <Grid item xs={12} md={6} lg={4} key={`${card.title}-${index}`}>
            <ExampleCard
              title={card.title}
              description={card.description}
              sampleText={card.sampleText}
              sampleResult={card.sampleResult}
              sampleOptions={card.sampleOptions}
              getGroups={getGroups}
              changeInputResult={changeInputResult}
            />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
