import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import ToolTextInput from '@components/input/ToolTextInput';
import ToolTextResult from '@components/result/ToolTextResult';
import SimpleRadio from '@components/options/SimpleRadio';
import CheckboxWithDesc from '@components/options/CheckboxWithDesc';
import type { CardExampleType } from '@components/examples/ToolExamples';
import { ToolComponentProps } from '@tools/defineTool';
import removeDuplicateLines, {
  DuplicateRemovalMode,
  DuplicateRemoverOptions,
  NewlineOption
} from './service';
import ToolContent from '@components/ToolContent';

const initialValues: DuplicateRemoverOptions = {
  mode: 'all',
  newlines: 'filter',
  sortLines: false,
  trimTextLines: false
};

const operationModes: DuplicateRemovalMode[] = ['all', 'consecutive', 'unique'];
const newlineOptions: NewlineOption[] = ['preserve', 'filter', 'delete'];

// Sample data stays in English on purpose: it is user content, not UI copy.
const shoppingList = `Apples
Bananas
Milk
Eggs
Bread
Milk
Cheese
Apples
Yogurt`;
const shoppingListResult = `Apples
Bananas
Milk
Eggs
Bread
Cheese
Yogurt`;
const logEntries = `[INFO] Application started
[ERROR] Connection failed
[ERROR] Connection failed
[ERROR] Connection failed
[INFO] Retrying connection
[ERROR] Authentication error
[ERROR] Authentication error
[INFO] Connection established`;
const logEntriesResult = `[INFO] Application started
[ERROR] Connection failed
[INFO] Retrying connection
[ERROR] Authentication error
[INFO] Connection established`;
const colors = `Red
Blue
Green
Blue
Yellow
Purple
Red
Orange`;
const colorsResult = `Green
Yellow
Purple
Orange`;
const fruits = `  Apple
Banana
 Cherry
Apple
   Banana
Dragonfruit
 Elderberry `;
const fruitsResult = `Apple
Banana
Cherry
Dragonfruit
Elderberry`;

type ExampleKey = 'list' | 'log' | 'unique' | 'sort';
const examples: Record<
  ExampleKey,
  {
    sampleText: string;
    sampleResult: string;
    sampleOptions: DuplicateRemoverOptions;
  }
> = {
  list: {
    sampleText: shoppingList,
    sampleResult: shoppingListResult,
    sampleOptions: { ...initialValues, mode: 'all' }
  },
  log: {
    sampleText: logEntries,
    sampleResult: logEntriesResult,
    sampleOptions: { ...initialValues, mode: 'consecutive' }
  },
  unique: {
    sampleText: colors,
    sampleResult: colorsResult,
    sampleOptions: { ...initialValues, mode: 'unique' }
  },
  sort: {
    sampleText: fruits,
    sampleResult: fruitsResult,
    sampleOptions: {
      ...initialValues,
      mode: 'all',
      sortLines: true,
      trimTextLines: true
    }
  }
};
const exampleKeys: ExampleKey[] = ['list', 'log', 'unique', 'sort'];

export default function RemoveDuplicateLines({ title }: ToolComponentProps) {
  const { t } = useTranslation('string');
  const [input, setInput] = useState<string>('');
  const [result, setResult] = useState<string>('');

  const computeExternal = (
    optionsValues: typeof initialValues,
    inputText: string
  ) => {
    setResult(removeDuplicateLines(inputText, optionsValues));
  };

  const exampleCards: CardExampleType<typeof initialValues>[] = exampleKeys.map(
    (key) => ({
      title: t(`removeDuplicateLines.examples.${key}.title`),
      description: t(`removeDuplicateLines.examples.${key}.description`),
      sampleText: examples[key].sampleText,
      sampleResult: examples[key].sampleResult,
      sampleOptions: examples[key].sampleOptions
    })
  );

  return (
    <ToolContent
      title={title}
      input={input}
      inputComponent={<ToolTextInput value={input} onChange={setInput} />}
      resultComponent={
        <ToolTextResult
          title={t('removeDuplicateLines.resultTitle')}
          value={result}
        />
      }
      initialValues={initialValues}
      getGroups={({ values, updateField }) => [
        {
          title: t('removeDuplicateLines.groups.operationMode'),
          component: operationModes.map((value) => (
            <SimpleRadio
              key={value}
              checked={value === values.mode}
              title={t(`removeDuplicateLines.modes.${value}.title`)}
              description={t(`removeDuplicateLines.modes.${value}.description`)}
              onClick={() => updateField('mode', value)}
            />
          ))
        },
        {
          title: t('removeDuplicateLines.groups.newlines'),
          component: [
            ...newlineOptions.map((value) => (
              <SimpleRadio
                key={value}
                checked={value === values.newlines}
                title={t(`removeDuplicateLines.newlines.${value}.title`)}
                description={t(
                  `removeDuplicateLines.newlines.${value}.description`
                )}
                onClick={() => updateField('newlines', value)}
              />
            )),
            <CheckboxWithDesc
              key="trimTextLines"
              checked={values.trimTextLines}
              title={t('removeDuplicateLines.options.trimTextLines.title')}
              description={t(
                'removeDuplicateLines.options.trimTextLines.description'
              )}
              onChange={(checked) => updateField('trimTextLines', checked)}
            />
          ]
        },
        {
          title: t('removeDuplicateLines.groups.sortLines'),
          component: [
            <CheckboxWithDesc
              key="sortLines"
              checked={values.sortLines}
              title={t('removeDuplicateLines.options.sortOutput.title')}
              description={t(
                'removeDuplicateLines.options.sortOutput.description'
              )}
              onChange={(checked) => updateField('sortLines', checked)}
            />
          ]
        }
      ]}
      compute={computeExternal}
      setInput={setInput}
      exampleCards={exampleCards}
    />
  );
}
