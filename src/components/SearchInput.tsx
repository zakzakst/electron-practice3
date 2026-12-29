import { Input } from './ui/input';
import { Search } from 'lucide-react';

type SearchInputProps = {
  value: string;
  onChange: (value: string) => void;
};

export const SearchInput = ({ value, onChange }: SearchInputProps) => {
  return (
    <div>
      <h3 className="text-lg font-bold flex items-center gap-1">
        <Search className="w-4 h-4" />
        検索
      </h3>

      <div className="mt-2">
        <Input
          type="text"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="検索キーワードを入力..."
          autoFocus
        />
      </div>
    </div>
  );
};
