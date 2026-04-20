import { useTasks } from '../../../context/TasksContext';
import { useState } from 'react';
import Button from '../../../shared/Button';
import IconCross from '../../../assets/icons/IconCross';
import Card from '../../../shared/Card';
import ViewMode from './ViewMode';
import IconPensil from '../../../assets/icons/IconPensil';
import TaskForm from './TaskForm';

function Tasks({ searchQuery }) {
  const { filteredTasks, updateTask, assignees } = useTasks();
  const [isEditing, setIsEditing] = useState(false);
  const [activeId, setActiveId] = useState(null);
  const [viewMode, setViewMode] = useState('grid');
  const displayedTasks = searchQuery
    ? filteredTasks.filter((obj) =>
        obj.title.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    : filteredTasks;
  const activeCard = activeId
    ? displayedTasks.find((obj) => obj.id === activeId)
    : null;
  const { title, assignee, status, createdAt, dueDate, note } =
    activeCard || {};

  function handleUpdate(formData) {
    // Соединяем старые данные (id, createdAt) с новыми данными из формы
    updateTask({ ...activeCard, ...formData });
    setIsEditing(false); // Выходим из режима редактирования
  }
  function handleClose() {
    setActiveId(null);
    setIsEditing(false);
  }
  return (
    <>
      <ViewMode onChange={setViewMode} />
      <ul
        className={`${viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4' : 'flex flex-col gap-2'}`}
      >
        {displayedTasks.map((obj) => {
          const { id, title, assignee, status } = obj;
          return (
            <li key={id}>
              <Card>
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h1 className="text-lg font-semibold mb-2">
                      Title: {title}
                    </h1>
                    <h2 className="text-sm text-gray-600 mb-1">
                      Assignee: {assignee}
                    </h2>
                    <p className="text-sm">Status: {status}</p>
                  </div>
                  <Button
                    onClick={() => {
                      setActiveId(id);
                      setIsEditing(true);
                    }}
                    className="ml-2"
                  >
                    <IconPensil />
                  </Button>
                </div>
                <Button onClick={() => setActiveId(id)}>Details...</Button>
              </Card>
            </li>
          );
        })}
      </ul>

      {activeCard && !isEditing && (
        <Card>
          <div className="flex justify-between items-center mb-4">
            <Button onClick={() => setIsEditing(true)}>
              <IconPensil />
              <span className="ml-2">Edit</span>
            </Button>
            <Button onClick={handleClose}>
              <IconCross />
            </Button>
          </div>
          <h1 className="text-xl font-bold mb-2">Title: {title}</h1>
          <h2 className="text-lg mb-2">Assignee: {assignee}</h2>
          <p className="mb-2">Status: {status}</p>
          <p className="mb-2">Created at: {createdAt}</p>
          <p className="mb-2">Due date: {dueDate}</p>
          <p className="mb-2">Note: {note}</p>
        </Card>
      )}

      {activeCard && isEditing && (
        <Card>
          <div className="mb-4">
            <Button onClick={() => setIsEditing(false)} className="mb-4">
              Cancel Editing
            </Button>
          </div>
          <TaskForm
            key={activeCard.id}
            mode="edit"
            initialData={activeCard}
            onSubmit={handleUpdate}
            assignees={assignees}
          />
        </Card>
      )}
    </>
  );
}

export default Tasks;
