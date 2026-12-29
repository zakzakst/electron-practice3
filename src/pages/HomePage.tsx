import { useEffect, useMemo, useState } from 'react';
import { SearchInput } from '@/components/SearchInput';
import { SearchResults } from '@/components/SearchResults';
import { LauncherItemsMock } from '@/mocks/launcher';
import { LauncherItem } from '@/types/launcher';

export const HomePage = () => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [selectedItem, setSelectedItem] = useState<LauncherItem | null>(null);

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return LauncherItemsMock;
    }

    return LauncherItemsMock.filter((item) => {
      const searchableText = [item.title, item.description, ...item.keywords]
        .join(' ')
        .toLowerCase();

      return searchableText.includes(normalizedQuery);
    });
  }, [query]);

  return (
    <>
      <div>
        <SearchInput value={query} onChange={setQuery} />
      </div>
      <div className="mt-6">
        <SearchResults
          items={filteredItems}
          selectedIndex={0}
          onSelect={() => {}}
        />
      </div>
    </>
  );
};
