import { useEffect, useMemo, useState } from 'react';
import Button from '../../../shared/Button';
import Select from '../../../shared/Select';

const EMPTY_INITIAL = Object.freeze({});

function buildFormState(initialData, assignees) {
  return {
    title: initialData.title ?? '',
    assignee: initialData.assignee ?? assignees[0] ?? '',
    status: initialData.status ?? 'todo',
    priority: initialData.priority ?? 'medium',
    dueDate: initialData.dueDate ?? '',
    note: initialData.note ?? '',
  };
}

function TaskForm({ initialData = EMPTY_INITIAL, onSubmit, assignees, mode }) {
  const resolvedMode = mode ?? (initialData.id != null ? 'edit' : 'create');

  const [formData, setFormData] = useState(() =>
    buildFormState(initialData, assignees),
  );

  const initialSnapshot = useMemo(
    () => ({
      id: initialData.id,
      title: initialData.title,
      assignee: initialData.assignee,
      status: initialData.status,
      priority: initialData.priority,
      dueDate: initialData.dueDate,
      note: initialData.note,
    }),
    [
      initialData.id,
      initialData.title,
      initialData.assignee,
      initialData.status,
      initialData.priority,
      initialData.dueDate,
      initialData.note,
    ],
  );

  useEffect(() => {
    setFormData(buildFormState(initialSnapshot, assignees));
  }, [initialSnapshot, assignees]);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit(formData);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3"
    >
      <div className="flex flex-col gap-1">
        <label
          htmlFor="title"
          className="text-xs font-medium text-slate-700 dark:text-slate-200 sm:text-sm"
        >
          Title
        </label>
        <input
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
          className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-900 outline-none transition duration-200 ease-in-out focus:ring-2 focus:ring-blue-400 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
        />
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <Select
          label="Assignee"
          name="assignee"
          value={formData.assignee}
          onChange={handleChange}
          options={assignees.map((assignee) => ({
            value: assignee,
            label: assignee,
          }))}
        />

        <Select
          label="Status"
          name="status"
          value={formData.status}
          onChange={handleChange}
          options={[
            { value: 'todo', label: 'To Do' },
            { value: 'in-progress', label: 'In Progress' },
            { value: 'done', label: 'Done' },
          ]}
        />

        <Select
          label="Priority"
          name="priority"
          value={formData.priority}
          onChange={handleChange}
          options={[
            { value: 'critical', label: 'Critical' },
            { value: 'high', label: 'High' },
            { value: 'medium', label: 'Medium' },
            { value: 'low', label: 'Low' },
          ]}
        />
      </div>

      <div className="flex flex-col gap-1">
        <label
          htmlFor="dueDate"
          className="text-xs font-medium text-slate-700 dark:text-slate-200 sm:text-sm"
        >
          Due Date
        </label>
        <input
          type="date"
          id="dueDate"
          name="dueDate"
          value={formData.dueDate}
          onChange={handleChange}
          className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-900 outline-none transition duration-200 ease-in-out focus:ring-2 focus:ring-blue-400 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label
          htmlFor="note"
          className="text-xs font-medium text-slate-700 dark:text-slate-200 sm:text-sm"
        >
          Note
        </label>
        <textarea
          id="note"
          name="note"
          value={formData.note}
          onChange={handleChange}
          rows={3}
          className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-900 outline-none transition duration-200 ease-in-out focus:ring-2 focus:ring-blue-400 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
        />
      </div>

      <Button
        type="submit"
        className="w-full bg-blue-600 text-white hover:bg-blue-500 hover:shadow-md"
      >
        {resolvedMode === 'edit' ? 'Save Changes' : 'Create Task'}
      </Button>
    </form>
  );
}

export default TaskForm;
