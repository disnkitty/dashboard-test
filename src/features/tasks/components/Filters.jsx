import Select from '../../../shared/Select';
import Button from '../../../shared/Button';
import IconCross from '../../../assets/icons/IconCross';
import { useTasks } from '../../../context/TasksContext';

function Filters() {
  const { status, setStatus, assignee, setAssignee, assignees } = useTasks();

  function handleStatusChange(e) {
    setStatus(e.target.value);
  }

  function handleAssigneeChange(e) {
    setAssignee(e.target.value);
  }

  const assigneeOptions = [
    { value: 'all', label: 'all' },
    ...assignees.map((a) => ({ value: a, label: a })),
  ];

  return (
    <div className="rounded-xl mb-3 mt-3 border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-end">
        <Select
          onChange={handleStatusChange}
          value={status}
          label="Status"
          options={[
            { value: 'all', label: 'all' },
            { value: 'todo', label: 'todo' },
            { value: 'in-progress', label: 'in-progress' },
            { value: 'done', label: 'done' },
          ]}
          className="w-full sm:max-w-[220px]"
        />
        <Select
          onChange={handleAssigneeChange}
          value={assignee}
          label="Assignee"
          options={assigneeOptions}
          className="w-full sm:max-w-[220px]"
        />

        <div className="flex items-center gap-2">
          <p className="text-sm text-slate-500 dark:text-slate-400">Clear</p>
          <Button
            onClick={() => {
              setStatus('all');
              setAssignee('all');
            }}
            className="rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-600 hover:bg-slate-200 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100 dark:hover:bg-slate-600"
            aria-label="Clear filters"
          >
            <IconCross size="sm" />
          </Button>
        </div>
      </div>
      <div className="mt-2 border-t border-slate-200 pt-2 text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
        Filter tasks by status and assignee.
      </div>
    </div>
  );
}

export default Filters;
