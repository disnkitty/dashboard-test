import { useTasks } from '../../../context/TasksContext';
import Button from '../../../shared/Button';
import Card from '../../../shared/Card';
import IconPensil from '../../../assets/icons/IconPensil';

function getStatusBadgeClass(status) {
  if (status === 'done') return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-200';
  if (status === 'in-progress') return 'bg-blue-100 text-blue-700 dark:bg-blue-900/60 dark:text-blue-200';
  return 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-100';
}

function getPriorityBadgeClass(priority) {
  const normalized = priority?.toLowerCase() ?? 'medium';
  if (normalized === 'critical') return 'bg-red-500 text-white';
  if (normalized === 'high') return 'bg-orange-400 text-white';
  if (normalized === 'low') return 'bg-green-400 text-white';
  return 'bg-yellow-300 text-black';
}

function isOverdue(dueDate) {
  if (!dueDate) return false;
  const due = new Date(dueDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return due < today;
}

function Tasks({ searchQuery, viewMode, onEditTask }) {
  const { filteredTasks } = useTasks();

  const displayedTasks = searchQuery
    ? filteredTasks.filter((obj) =>
        obj.title.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    : filteredTasks;

  return (
    <section>
      <ul
        className={
          viewMode === 'grid'
            ? 'grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3'
            : 'flex flex-col gap-2.5'
        }
      >
        {displayedTasks.map((obj) => {
          const {
            id,
            title,
            assignee,
            status,
            createdAt,
            dueDate,
            note,
            priority = 'medium',
          } = obj;
          const overdue = isOverdue(dueDate);

          return (
            <li key={id}>
              <Card className="h-full rounded-xl p-4 hover:scale-[1.01] hover:shadow-lg">
                <div
                  className={`flex flex-col gap-4 ${
                    viewMode === 'list' ? 'sm:flex-row sm:items-start sm:justify-between' : ''
                  }`}
                >
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-2 py-1 text-xs font-semibold ${getStatusBadgeClass(status)}`}
                      >
                        {status}
                      </span>
                      <span
                        className={`rounded-full px-2 py-1 text-xs font-semibold ${getPriorityBadgeClass(priority)}`}
                      >
                        {priority}
                      </span>
                    </div>

                    <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50">
                      {title}
                    </h3>

                    <p className="text-xs text-slate-600 dark:text-slate-300 sm:text-sm">
                      {note || 'No description provided.'}
                    </p>

                    <div className="grid grid-cols-1 gap-1.5 text-xs text-slate-600 dark:text-slate-300 sm:grid-cols-2 sm:text-sm">
                      <p>
                        <span className="font-medium text-slate-800 dark:text-slate-100">
                          Assignee:
                        </span>{' '}
                        {assignee}
                      </p>
                      <p>
                        <span className="font-medium text-slate-800 dark:text-slate-100">
                          Created:
                        </span>{' '}
                        {createdAt || 'N/A'}
                      </p>
                      <p
                        className={
                          overdue
                            ? 'font-semibold text-red-500'
                            : 'text-slate-600 dark:text-slate-300'
                        }
                      >
                        <span className="font-medium text-slate-800 dark:text-slate-100">
                          Deadline:
                        </span>{' '}
                        {dueDate || 'N/A'}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 justify-end">
                    <Button
                      onClick={() => onEditTask(obj)}
                      className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 sm:text-sm"
                    >
                      <IconPensil size="sm" />
                      <span>Edit</span>
                    </Button>
                  </div>
                </div>
              </Card>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default Tasks;
