import IconMoon from '../assets/icons/IconMoon';
import IconSun from '../assets/icons/IconSun';
import Button from '../shared/Button';

function Header({ mode, toggleMode }) {
  const isDark = mode === 'night';

  return (
    <header className="mb-4 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:px-5">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-lg font-semibold tracking-tight sm:text-xl">
            Task Management
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
            Plan work, track deadlines, and keep delivery on schedule.
          </p>
        </div>

        <button
          onClick={toggleMode}
          className={`relative flex h-9 w-16 justify-start !rounded-full !p-1 transition-colors duration-300 ${
            isDark ? 'bg-slate-800' : 'bg-slate-200'
          }`}
          aria-label="Toggle dark mode"
        >
          <span
            className={`flex h-7 w-7 transform items-center justify-center rounded-full transition-transform duration-300 ease-in-out ${
              isDark
                ? 'translate-x-7 dark:bg-slate-950'
                : 'translate-x-0 bg-white shadow-sm'
            }`}
          >
            {isDark ? (
              <IconMoon size="sm" />
            ) : (
              <IconSun className="text-amber-500" size="sm" />
            )}
          </span>
        </button>
      </div>
    </header>
  );
}

export default Header;
