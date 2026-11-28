import { stringTools } from '../pages/tools/string';
import { imageTools } from '../pages/tools/image';
import { audioTools } from '../pages/tools/audio';
import { DefinedTool, ToolCategory, UserType } from './defineTool';
import { capitalizeFirstLetter } from '@utils/string';
import { Entries } from 'type-fest';
import { IconifyIcon } from '@iconify/react/dist/offline';
import { pdfTools } from '../pages/tools/pdf';
import { TFunction } from 'i18next';
import { FullI18nKey, I18nNamespaces } from '../i18n';

const toolCategoriesOrder: ToolCategory[] = [
  'pdf',
  'image-generic',
  'string',
  'audio'
];
export const tools: DefinedTool[] = [
  ...pdfTools,
  ...imageTools,
  ...stringTools,
  ...audioTools
];
const categoriesConfig: {
  type: ToolCategory;
  title: FullI18nKey;
  value: FullI18nKey;
  icon: IconifyIcon | string;
}[] = [
  {
    type: 'pdf',
    icon: 'tabler:pdf',
    value: 'translation:categories.pdf.description',
    title: 'translation:categories.pdf.title'
  },
  {
    type: 'image-generic',
    icon: 'material-symbols-light:image-outline-rounded',
    value: 'translation:categories.image-generic.description',
    title: 'translation:categories.image-generic.title'
  },
  {
    type: 'string',
    icon: 'solar:text-bold-duotone',
    value: 'translation:categories.string.description',
    title: 'translation:categories.string.title'
  },
  {
    type: 'audio',
    icon: 'mdi:microphone-message',
    value: 'translation:categories.audio.description',
    title: 'translation:categories.audio.title'
  }
];
const CATEGORIES_USER_TYPES_MAPPINGS: Partial<Record<ToolCategory, UserType>> =
  {
    'image-generic': 'generalUsers'
  };
// Filter tools by user types
export const filterToolsByUserTypes = (
  tools: DefinedTool[],
  userTypes: UserType[]
): DefinedTool[] => {
  if (userTypes.length === 0) return tools;

  return tools.filter((tool) => {
    if (CATEGORIES_USER_TYPES_MAPPINGS[tool.type]) {
      return userTypes.includes(CATEGORIES_USER_TYPES_MAPPINGS[tool.type]!);
    }
    // If tool has no userTypes defined, show it to all users
    if (!tool.userTypes || tool.userTypes.length === 0) return true;

    // Check if tool has any of the selected user types
    return tool.userTypes.some((userType) => userTypes.includes(userType));
  });
};

/**
 * Returns the Levenshtein distance between two strings.
 * @param a - First string.
 * @param b - Second string.
 * @returns Minimum number of single-character edits (insert, delete, substitute).
 */
const levenshtein = (a: string, b: string): number => {
  if (a === b) return 0;
  const aLen = a.length;
  const bLen = b.length;

  if (aLen === 0) return bLen;
  if (bLen === 0) return aLen;

  const dp: number[][] = Array.from({ length: aLen + 1 }, () =>
    Array<number>(bLen + 1).fill(0)
  );

  for (let i = 0; i <= aLen; i += 1) dp[i][0] = i;
  for (let j = 0; j <= bLen; j += 1) dp[0][j] = j;

  for (let i = 1; i <= aLen; i += 1) {
    for (let j = 1; j <= bLen; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;

      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
    }
  }

  return dp[aLen][bLen];
};

type SearchField = {
  text: string;
  words: string[];
  weight: number;
};
type SearchT = TFunction<I18nNamespaces[]>;

const toolSearchFields = (tool: DefinedTool, t: SearchT): SearchField[] => {
  const field = (text: string, weight: number): SearchField => {
    const normalized = normalizeText(text);
    return { text: normalized, words: splitWords(normalized), weight };
  };
  return [
    field(t(tool.name), 5),
    field(t(tool.shortDescription), 3),
    field(t(tool.description), 2),
    ...(tool.keywords ?? []).map((keyword) => field(keyword, 4))
  ];
};

const splitWords = (text: string): string[] =>
  text.split(/[^a-z0-9]+/g).filter(Boolean);

/**
 * Normalizes a string by converting it to lowercase and removing diacritics
 * (accent marks). Useful for locale-insensitive string comparison and search.
 *
 * @param text - The string to normalize
 * @returns The normalized string with lowercase letters and no diacritics
 */
const normalizeText = (text: string): string =>
  text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/\p{Diacritic}/gu, '')
    .trim()
    .replace(/\s+/g, ' ');

// CJK text has no word boundaries to tokenize on, so Chinese/Japanese/Korean
// runs are matched as whole substrings while latin words keep the fuzzy token
// matching below.
const CJK_RUN = /[\u3400-\u9fff\uf900-\ufaff]+/g;

const splitQuery = (normalizedQuery: string) => {
  const cjkRuns = normalizedQuery.match(CJK_RUN) ?? [];
  const latinPart = normalizedQuery.replace(CJK_RUN, ' ');
  const latinTokens: string[] = latinPart.match(/[a-z0-9]+/g) ?? [];
  // Expand alpha+digit concatenations, e.g. "base" + "64" -> "base64".
  // This, combined with per-tool `keywords`, allows us to support aliases like
  // "base 64" / "base64" / "b64" without requiring every form in every keyword list.
  for (let i = 0; i < latinTokens.length - 1; i += 1) {
    const current = latinTokens[i] ?? '';
    const next = latinTokens[i + 1] ?? '';
    if (/^[a-z]+$/.test(current) && /^\d+$/.test(next)) {
      latinTokens.push(`${current}${next}`);
    }
  }
  return { cjkRuns, latinTokens };
};

const scoreCjkRuns = (fields: SearchField[], cjkRuns: string[]): number => {
  let total = 0;
  for (const run of cjkRuns) {
    let best = 0;
    for (const field of fields) {
      if (!field.text.includes(run)) continue;
      // A field that is exactly the query ranks above a partial hit.
      const whole = field.text === run ? field.weight * 3 : field.weight * 2;
      best = Math.max(best, whole);
    }
    // Every CJK run must match somewhere, otherwise the tool is a non-match.
    if (best === 0) return 0;
    total += best;
  }
  return total;
};

const scoreLatinTokens = (fields: SearchField[], tokens: string[]): number => {
  let totalScore = 0;

  for (const token of tokens) {
    if (!token) continue;

    let bestForToken = 0;

    for (const field of fields) {
      let fieldScore = 0;

      if (field.text.includes(token)) {
        // Base score for substring match
        fieldScore = field.weight * 2;

        if (field.words.includes(token)) {
          // Boost whole-word matches
          fieldScore += field.weight;
        }
      } else {
        for (const word of field.words) {
          // Quick length check before full distance calculation
          if (Math.abs(word.length - token.length) > 1) continue;

          const dist = levenshtein(token, word);
          if (dist === 1) {
            fieldScore = Math.max(fieldScore, field.weight);
          }
        }
      }

      if (fieldScore > bestForToken) {
        bestForToken = fieldScore;
      }
    }
    // If any token fails to match (exact or fuzzy), treat the tool as a non-match.
    if (bestForToken === 0) return 0;

    totalScore += bestForToken;
  }

  return totalScore;
};

const computeToolScore = (
  fields: SearchField[],
  cjkRuns: string[],
  tokens: string[]
): number => {
  const cjkScore = scoreCjkRuns(fields, cjkRuns);
  if (cjkRuns.length > 0 && cjkScore === 0) return 0;
  const latinScore = scoreLatinTokens(fields, tokens);
  if (tokens.length > 0 && latinScore === 0) return 0;
  return cjkScore + latinScore;
};

export const filterTools = (
  tools: DefinedTool[],
  query: string,
  userTypes: UserType[] = [],
  t: SearchT
): DefinedTool[] => {
  let filteredTools = tools;

  // First filter by user types
  if (userTypes.length > 0) {
    filteredTools = filterToolsByUserTypes(tools, userTypes);
  }

  const normalizedQuery = normalizeText(query);

  // If query is empty after normalization, return all tools (after user-type filtering)
  if (!normalizedQuery) return filteredTools;

  const { cjkRuns, latinTokens } = splitQuery(normalizedQuery);
  if (cjkRuns.length === 0 && latinTokens.length === 0) return filteredTools;

  const scored = filteredTools
    .map((tool) => ({
      tool,
      score: computeToolScore(toolSearchFields(tool, t), cjkRuns, latinTokens)
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;

      const aName = t(a.tool.name).toLowerCase();
      const bName = t(b.tool.name).toLowerCase();

      return aName.localeCompare(bName);
    });

  return scored.map(({ tool }) => tool);
};

export const getToolCategories = (tool: DefinedTool): ToolCategory[] =>
  Array.from(new Set([tool.type, ...(tool.alternativeCategories ?? [])]));

export const getToolsByCategory = (
  userTypes: UserType[] = [],
  t: TFunction<I18nNamespaces[]>,
  allTools: DefinedTool[] = tools
): {
  title: string;
  rawTitle: string;
  description: string;
  icon: IconifyIcon | string;
  type: ToolCategory;
  example: { title: string; path: string };
  tools: DefinedTool[];
  userTypes: UserType[]; // <-- Add this line
}[] => {
  const groupedByType: Partial<Record<ToolCategory, DefinedTool[]>> = {};

  const addToolToCategory = (category: ToolCategory, tool: DefinedTool) => {
    groupedByType[category] = groupedByType[category] ?? [];
    groupedByType[category]!.push(tool);
  };

  // Native tools come first so the "example" tool of a category stays a native one
  for (const tool of allTools) {
    addToolToCategory(tool.type, tool);
  }

  // Tools are then added to the alternative categories they declared
  for (const tool of allTools) {
    for (const category of tool.alternativeCategories ?? []) {
      if (category === tool.type) continue;
      addToolToCategory(category, tool);
    }
  }

  return (Object.entries(groupedByType) as Entries<typeof groupedByType>)
    .map(([type, categoryTools]) => {
      const categoryConfig = categoriesConfig.find(
        (config) => config.type === type
      );

      // Filter tools by user types if specified
      const filteredTools =
        userTypes.length > 0
          ? filterToolsByUserTypes(categoryTools ?? [], userTypes)
          : categoryTools ?? [];

      // Aggregate unique userTypes from all tools in this category
      const aggregatedUserTypes = Array.from(
        new Set((filteredTools ?? []).flatMap((tool) => tool.userTypes ?? []))
      );

      return {
        rawTitle: categoryConfig?.title
          ? t(categoryConfig.title)
          : capitalizeFirstLetter(type),
        title: categoryConfig?.title
          ? t(categoryConfig.title)
          : `${capitalizeFirstLetter(type)} Tools`,
        description: categoryConfig?.value ? t(categoryConfig.value) : '',
        type,
        icon: categoryConfig!.icon,
        tools: filteredTools,
        example:
          filteredTools.length > 0
            ? { title: filteredTools[0].name, path: filteredTools[0].path }
            : { title: '', path: '' },
        userTypes: aggregatedUserTypes // <-- Add this line
      };
    })
    .filter((category) => category.tools.length > 0)
    .filter((category) =>
      userTypes.length > 0
        ? [...category.userTypes, CATEGORIES_USER_TYPES_MAPPINGS[category.type]]
            .filter(Boolean)
            .some((categoryUserType) => userTypes.includes(categoryUserType!))
        : true
    ) // Only show categories with tools
    .sort(
      (a, b) =>
        toolCategoriesOrder.indexOf(a.type) -
        toolCategoriesOrder.indexOf(b.type)
    );
};
