import IconSearch from '../../../assets/icons/IconSearch';


function SearchInput({ onSearch }) {
  return (
    <div className="flex h-10 w-full items-center gap-2 rounded-xl mt-4 mb-4 border border-slate-200 bg-white px-3 shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <IconSearch className="shrink-0 text-slate-400 dark:text-slate-300" size="sm" />
      <input
        type="search"
        name="room-search"
        placeholder="Search tasks by title"
        className="min-w-0 flex-1 border-0 bg-transparent text-xs text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-0 dark:text-slate-100 dark:placeholder:text-slate-500 sm:text-sm"
        autoComplete="off"
        onChange={(e) => onSearch(e.target.value)}
      />
    </div>
  );
}

export default SearchInput;
