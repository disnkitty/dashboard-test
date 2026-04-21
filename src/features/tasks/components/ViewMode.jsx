import Button from '../../../shared/Button';
import IconGrid from '../../../assets/icons/IconGrid';
import IconList from '../../../assets/icons/IconList';

function ViewMode({ tasksAmount, mode, onChange }) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
      <p className="text-xs font-medium text-slate-600 dark:text-slate-300 sm:text-sm">
        Showing {tasksAmount} tasks
      </p>
      <div className="flex items-center gap-2">
        <p className="text-xs text-slate-500 dark:text-slate-400 sm:text-sm">View:</p>
        <Button
          onClick={() => onChange('grid')}
          className={`rounded-lg border px-2.5 py-1.5 ${
            mode === 'grid'
              ? 'border-blue-500 bg-blue-50 text-blue-700 dark:border-blue-400 dark:bg-blue-900/40 dark:text-blue-200'
              : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          <IconGrid size="sm" />
        </Button>
        <Button
          onClick={() => onChange('list')}
          className={`rounded-lg border px-2.5 py-1.5 ${
            mode === 'list'
              ? 'border-blue-500 bg-blue-50 text-blue-700 dark:border-blue-400 dark:bg-blue-900/40 dark:text-blue-200'
              : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          <IconList size="sm" />
        </Button>
      </div>
    </div>
  );
}

export default ViewMode;
