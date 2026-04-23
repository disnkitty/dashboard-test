import Filters from '../features/tasks/components/Filters';
import { useState } from 'react';
import ViewMode from '../features/tasks/components/ViewMode';
import Tasks from '../features/tasks/components/Tasks';
import SearchInput from '../features/tasks/components/SearchInput';
import TaskForm from '../features/tasks/components/TaskForm';
import Button from '../shared/Button';
import IconCross from '../assets/icons/IconCross';
import { useTasks } from '../context/TasksContext';

function TasksSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [activeTask, setActiveTask] = useState(null);
  const { assignees, addTask, updateTask, filteredTasks } = useTasks();

  function openCreateForm() {
    setActiveTask(null);
    setIsFormOpen(true);
  }

  function openEditForm(task) {
    setActiveTask(task);
    setIsFormOpen(true);
  }

  function closeForm() {
    setIsFormOpen(false);
    setActiveTask(null);
  }

  function handleSubmitTask(formData) {
    if (activeTask) {
      updateTask({ ...activeTask, ...formData });
    } else {
      addTask({
        id: Date.now(),
        createdAt: new Date().toISOString().split('T')[0],
        ...formData,
      });
    }

    closeForm();
  }

  return (
    <div>
      <SearchInput onSearch={setSearchQuery} />
      <Filters />
      <div className=" mb-3 flex flex-col gap-2.5 rounded-xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:flex-row sm:items-center sm:justify-between">
        <ViewMode
          tasksAmount={filteredTasks.length}
          mode={viewMode}
          onChange={setViewMode}
        />
        <Button
          onClick={openCreateForm}
          className="w-full bg-blue-600 text-white hover:scale-[1.01] hover:shadow-lg sm:w-auto"
        >
          + New Task
        </Button>
      </div>

      <Tasks
        searchQuery={searchQuery}
        viewMode={viewMode}
        onEditTask={openEditForm}
      />

      {isFormOpen && (
        <div
         onClick={closeForm}
className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 backdrop-blur-[1px] sm:items-center sm:p-4"        >
          <div
className="flex w-full max-h-[90dvh] flex-col overflow-hidden rounded-t-2xl border-t border-slate-200 bg-white shadow-xl transition-transform duration-300 ease-in-out dark:border-slate-700 dark:bg-slate-800 sm:max-h-[88vh] sm:w-full sm:max-w-2xl sm:rounded-2xl sm:border"            onClick={(e) => e.stopPropagation()}
          >
           <div className="flex items-center justify-between border-b border-slate-100 p-4 dark:border-slate-700 sm:p-5">
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100 sm:text-lg">
                {activeTask ? 'Edit Task' : 'Create Task'}
              </h2>
              <Button
                onClick={closeForm}
                aria-label="Close form"
              >
                <IconCross size="sm" />
              </Button>
            </div>
            <div className="overflow-y-auto p-4 sm:p-5">
              <TaskForm
                key={activeTask ? activeTask.id : 'create-task'}
                mode={activeTask ? 'edit' : 'create'}
                initialData={activeTask || undefined}
                onSubmit={handleSubmitTask}
                assignees={assignees}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default TasksSection;
