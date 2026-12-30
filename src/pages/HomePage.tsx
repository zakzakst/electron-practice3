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

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setSelectedIndex((current) =>
          Math.min(current + 1, filteredItems.length - 1),
        );
      }

      if (event.key === 'ArrowUp') {
        event.preventDefault();
        setSelectedIndex((current) => Math.max(current - 1, 0));
      }

      if (event.key === 'Enter') {
        const item = filteredItems[selectedIndex];
        if (item) {
          setSelectedItem(item);
        }
      }

      if (event.key === 'Escape') {
        setQuery('');
        setSelectedItem(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [filteredItems, selectedIndex]);

  const handleSelect = async (item: LauncherItem) => {
    setSelectedIndex(filteredItems.indexOf(item));
    setSelectedItem(item);

    if (!item.actionId) {
      return;
    }

    const result = await window.ipc.runLauncherAction(item.actionId);

    console.log(result);
  };

  return (
    <>
      <div>
        <SearchInput value={query} onChange={setQuery} />
      </div>
      <div className="mt-6">
        <SearchResults
          items={filteredItems}
          selectedIndex={selectedIndex}
          onSelect={handleSelect}
        />
      </div>

      {selectedItem && <div className="mt-6">選択中：{selectedItem.title}</div>}
    </>
  );
};
