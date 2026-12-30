import type { LauncherItem } from '../types/launcher';
import { cn } from '@/lib/utils';
import { AppWindow, Folder, File, Command } from 'lucide-react';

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
    return <div>該当する項目がありません</div>;
  }

  return (
    <div className="border">
      {items.map((item, index) => (
        <div
          role="button"
          key={item.id}
          className={cn(
            'grid grid-cols-[24px_1fr_24px] gap-1 items-center p-2 nth-[n+2]:border-t',
            {
              'bg-amber-200': index === selectedIndex,
            },
          )}
          onClick={() => onSelect(item)}
        >
          <div>
            {item.type === 'application' && <AppWindow className="w-5 h-5" />}
            {item.type === 'folder' && <Folder className="w-5 h-5" />}
            {item.type === 'file' && <File className="w-5 h-5" />}
            {item.type === 'command' && <Command className="w-5 h-5" />}
          </div>

          <div>
            <div className="font-bold">{item.title}</div>
            <div className="text-sm">{item.description}</div>
          </div>

          <div>
            {index === selectedIndex && <div className="text-center">↵</div>}
          </div>
        </div>
      ))}
    </div>
  );
};
