import { useTasks } from '../../../context/TasksContext';
import Button from '../../../shared/Button';
import Card from '../../../shared/Card';
import IconPensil from '../../../assets/icons/IconPensil';
import IconBin from '../../../assets/icons/IconBin';
import { useState } from 'react';




function getStatusBadgeClass(status) {
  if (status === 'done')
    return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-200';
  if (status === 'in-progress')
    return 'bg-blue-100 text-blue-700 dark:bg-blue-900/60 dark:text-blue-200';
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
  const { filteredTasks, removeTask } = useTasks();
const [taskToDelete, setTaskToDelete] = useState(null);


  const displayedTasks = searchQuery
    ? filteredTasks.filter((obj) =>
        obj.title.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    : filteredTasks;
const confirmDeletion = () => {
    if (taskToDelete) {
      removeTask(taskToDelete.id);
      setTaskToDelete(null);    
    }
  };
  const cancelDeletion = () => {
    setTaskToDelete(null);
  };
  return (
    <section>
      <ul
        className={
          viewMode === 'grid'
            ? 'grid grid-cols-1 gap-3 sm:grid-cols-2 mt-3 xl:grid-cols-3'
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
    <Card className="h-full rounded-xl p-4 hover:scale-[1.01] hover:shadow-lg transition-transform">
      <div
        className={`flex gap-4 ${
          viewMode === 'list'
            ? 'flex-col sm:flex-row sm:items-center sm:justify-between'
            : 'flex-col'
        }`}
      >
        
        {/* 1. Content */}
        <div className="flex flex-col flex-1 gap-1">
          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50">
            {title}
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 sm:text-sm">
            {note || 'No description provided.'}
          </p>
        </div>

        {/* 2. Meta */}
        <div
          className={`flex ${
            viewMode === 'list'
              ? 'flex-row items-center gap-6'
              : 'flex-col gap-3'
          }`}
        >
          <div className="flex items-center gap-2">
            <span className={`rounded-full px-2 py-1 text-xs font-semibold ${getStatusBadgeClass(status)}`}>
              {status}
            </span>
            <span className={`rounded-full px-2 py-1 text-xs font-semibold ${getPriorityBadgeClass(priority)}`}>
              {priority}
            </span>
          </div>

          <div className={`text-xs text-slate-600 dark:text-slate-300 sm:text-sm ${viewMode === 'list' ? 'flex gap-4' : 'grid grid-cols-1 sm:grid-cols-2 gap-1.5'}`}>
            <p><span className="font-medium text-slate-800 dark:text-slate-100">Assignee:</span> {assignee}</p>
            <p><span className="font-medium text-slate-800 dark:text-slate-100">Created:</span> {createdAt || 'N/A'}</p>
            <p className={overdue ? 'font-semibold text-red-500' : ''}>
              <span className="font-medium text-slate-800 dark:text-slate-100">Deadline:</span> {dueDate || 'N/A'}
            </p>
          </div>
        </div>

        {/* 3. Actions */}
        <div className="flex items-center gap-2 shrink-0 justify-end mt-2 sm:mt-0">
          <Button
            onClick={() => onEditTask(obj)}
            className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 sm:text-sm"
          >
            <IconPensil size="sm" />
            <span>Edit</span>
          </Button>
          <Button
            onClick={() => setTaskToDelete(obj)}
            className="flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs text-red-700 hover:bg-red-100 dark:border-red-900/30 dark:bg-red-950 dark:text-red-400 dark:hover:bg-red-900/50 sm:text-sm"
          >
            <IconBin size="sm" />
            <span>Delete</span>
          </Button>
        </div>

      </div>
    </Card>
  </li>
);
        })}
      </ul>
      {taskToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-xl bg-white p-6 shadow-xl dark:bg-slate-800">
            <h3 className="mb-2 text-lg font-semibold text-slate-900 dark:text-slate-50">
              Confirm deletion
            </h3>
            <p className="mb-6 text-sm text-slate-600 dark:text-slate-300">
              Are you sure you want to delete the task <strong>"{taskToDelete.title}"</strong>? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-3">
              <Button
                onClick={cancelDeletion}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                Cancel
              </Button>
              <Button
                onClick={confirmDeletion}
                className="rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white hover:bg-red-600"
              >
                Delete
              </Button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Tasks;
