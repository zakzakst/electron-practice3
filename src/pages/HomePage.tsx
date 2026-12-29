import { SearchInput } from '@/components/SearchInput';
import { SearchResults } from '@/components/SearchResults';

export const HomePage = () => {
  return (
    <>
      <SearchInput value="" onChange={() => {}} />
      <SearchResults items={[]} selectedIndex={0} onSelect={() => {}} />
    </>
  );
};
