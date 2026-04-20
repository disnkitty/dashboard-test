import { useEffect, useMemo, useState } from 'react';
import Button from '../../../shared/Button';
import Select from '../../../shared/Select';

// Stable default so hooks that depend on `initialData` do not see a new object every render.
const EMPTY_INITIAL = Object.freeze({});

function buildFormState(initialData, assignees) {
  return {
    title: initialData.title ?? '',
    assignee: initialData.assignee ?? assignees[0] ?? '',
    status: initialData.status ?? 'todo',
    dueDate: initialData.dueDate ?? '',
    note: initialData.note ?? '',
  };
}

// initialData: task to edit (must include `id`) or stable empty object for create.
// mode: optional override; otherwise inferred from `initialData.id`.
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
      dueDate: initialData.dueDate,
      note: initialData.note,
    }),
    [
      initialData.id,
      initialData.title,
      initialData.assignee,
      initialData.status,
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
    // Передаем payload — пэйлОуд — полезную нагрузку (данные) наверх
    onSubmit(formData);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 border p-4 rounded"
    >
      <div className="flex flex-col gap-1">
        <label htmlFor="title">Title</label>
        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
          className="border rounded px-3 py-2"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="assignee">Assignee</label>
        <Select
          name="assignee"
          value={formData.assignee}
          onChange={handleChange}
          options={assignees.map((assignee) => ({
            value: assignee,
            label: assignee,
          }))}
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="status">Status</label>
        <Select
          name="status"
          value={formData.status}
          onChange={handleChange}
          options={[
            { value: 'todo', label: 'To Do' },
            { value: 'in-progress', label: 'In Progress' },
            { value: 'done', label: 'Done' },
          ]}
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="dueDate">Due Date</label>
        <input
          type="date"
          name="dueDate"
          value={formData.dueDate}
          onChange={handleChange}
          className="border rounded px-3 py-2"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="note">Note</label>
        <textarea
          name="note"
          value={formData.note}
          onChange={handleChange}
          rows={3}
          className="border rounded px-3 py-2"
        />
      </div>

      <Button type="submit">
        {resolvedMode === 'edit' ? 'Save Changes' : 'Create Task'}
      </Button>
    </form>
  );
}

export default TaskForm;
