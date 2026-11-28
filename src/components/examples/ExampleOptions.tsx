import ToolOptionGroups, {
  ToolOptionGroup
} from '@components/options/ToolOptionGroups';
import { GetGroupsType } from '@components/options/ToolOptions';
import React from 'react';

export default function ExampleOptions<T>({
  options,
  getGroups
}: {
  options: T;
  getGroups: GetGroupsType<T> | null;
}) {
  // Example cards are read-only: they pass `values` but no real Formik bag,
  // so the updater is a no-op and the result is just the rendered groups.
  const exampleBag = {
    values: options,
    updateField: () => {}
  } as unknown as Parameters<GetGroupsType<T>>[0];
  const groups = getGroups?.(exampleBag) as unknown as ToolOptionGroup[];
  return <ToolOptionGroups groups={groups ?? []} vertical />;
}
