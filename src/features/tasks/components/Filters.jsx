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
    <div>
      <div>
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
        />
      </div>
      <div>
        <Select
          onChange={handleAssigneeChange}
          value={assignee}
          label="Assignee"
          options={assigneeOptions}
        />
      </div>
      <div>
        <p>Clear filters</p>
        <Button
          onClick={() => {
            setStatus('all');
            setAssignee('all');
          }}
        >
          <IconCross />
        </Button>
      </div>
    </div>
  );
}

export default Filters;
