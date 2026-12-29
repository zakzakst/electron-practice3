import type { LauncherItem } from '../types/launcher';

type SearchResultsProps = {
  items: LauncherItem[];
  selectedIndex: number;
  onSelect: (item: LauncherItem) => void;
};

export const SearchResults = ({
  items,
  selectedIndex,
  onSelect,
}: SearchResultsProps) => {
  if (items.length === 0) {
    return (
      <div className="search-results__empty">該当する項目がありません</div>
    );
  }

  return (
    <div className="search-results">
      {items.map((item, index) => (
        <button
          key={item.id}
          className={`search-result ${
            index === selectedIndex ? 'is-selected' : ''
          }`}
          onClick={() => onSelect(item)}
        >
          <div className="search-result__icon">
            {item.type === 'application' && '🖥️'}
            {item.type === 'folder' && '📁'}
            {item.type === 'file' && '📄'}
            {item.type === 'command' && '⚙️'}
          </div>

          <div className="search-result__content">
            <div className="search-result__title">{item.title}</div>

            <div className="search-result__description">{item.description}</div>
          </div>

          {index === selectedIndex && (
            <span className="search-result__enter">↵</span>
          )}
        </button>
      ))}
    </div>
  );
};
