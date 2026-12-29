import { SearchInput } from '@/components/SearchInput';
import { SearchResults } from '@/components/SearchResults';
import { LauncherItemsMock } from '@/mocks/launcher';

export const HomePage = () => {
  return (
    <>
      <div>
        <SearchInput value="" onChange={() => {}} />
      </div>
      <div className="mt-6">
        <SearchResults
          items={LauncherItemsMock}
          selectedIndex={0}
          onSelect={() => {}}
        />
      </div>
    </>
  );
};
