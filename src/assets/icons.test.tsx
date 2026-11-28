import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { Icon, addCollection } from '@iconify/react/dist/offline';
import { iconCollections } from './icons';
import { tools } from '@tools/index';

describe('bundled icons', () => {
  it('every icon referenced by registered tools and the UI is registered locally', () => {
    for (const collection of Object.values(iconCollections)) {
      addCollection(collection);
    }
    const names = new Set<string>([
      ...tools.map((tool) => tool.icon as string),
      ...Object.values(iconCollections).flatMap((set) =>
        Object.keys(set.icons ?? {}).map((name) => `${set.prefix}:${name}`)
      )
    ]);
    for (const name of names) {
      const { container } = render(<Icon icon={name} />);
      expect(container.querySelector('svg'), name).not.toBeNull();
    }
  });

  it('does not bundle the online API hosts', async () => {
    const offline = await import('@iconify/react/dist/offline');
    expect(typeof offline.addCollection).toBe('function');
    expect(
      (offline as unknown as Record<string, unknown>).loadIcons
    ).toBeUndefined();
  });
});
