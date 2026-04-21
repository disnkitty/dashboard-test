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
    <section className="space-y-3 lg:space-y-4">
      <SearchInput onSearch={setSearchQuery} />
      <Filters />
      <div className="flex flex-col gap-2.5 rounded-xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:flex-row sm:items-center sm:justify-between">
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
          className="fixed inset-0 z-50 m-0 flex h-[100dvh] w-screen items-end justify-center bg-black/45 backdrop-blur-[1px] sm:items-center sm:p-4"
          onClick={closeForm}
        >
          <div
            className="mb-2 w-[calc(100%-1rem)] max-h-[90dvh] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-4 shadow-xl transition duration-200 ease-in-out dark:border-slate-700 dark:bg-slate-800 sm:mb-0 sm:max-h-[88vh] sm:w-full sm:max-w-2xl sm:p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100 sm:text-lg">
                {activeTask ? 'Edit Task' : 'Create Task'}
              </h2>
              <Button
                onClick={closeForm}
                className="rounded-lg border border-slate-200 bg-slate-100 px-1.5 py-1.5 text-slate-600 hover:bg-slate-200 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100 dark:hover:bg-slate-600"
                aria-label="Close form"
              >
                <IconCross size="sm" />
              </Button>
            </div>

            <TaskForm
              key={activeTask ? activeTask.id : 'create-task'}
              mode={activeTask ? 'edit' : 'create'}
              initialData={activeTask || undefined}
              onSubmit={handleSubmitTask}
              assignees={assignees}
            />
          </div>
        </div>
      )}
    </section>
  );
}

export default TasksSection;
