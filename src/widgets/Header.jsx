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

        <Button
          onClick={toggleMode}
          className={`relative h-9 w-16 rounded-full p-1 ${
            isDark ? 'bg-slate-700' : 'bg-slate-200'
          }`}
          aria-label="Toggle dark mode"
        >
          <span
            className={`absolute top-1 h-7 w-7 rounded-full bg-white shadow transition-all duration-200 ease-in-out dark:bg-slate-100 ${
              isDark ? 'left-8' : 'left-1'
            }`}
          />
          <span className="relative z-10 ml-auto mr-0.5">
            {isDark ? (
              <IconSun className="text-white" size="sm" />
            ) : (
              <IconMoon className="text-slate-700" size="sm" />
            )}
          </span>
        </Button>
      </div>
    </header>
  );
}

export default Header;
