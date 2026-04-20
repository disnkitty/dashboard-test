import { createContext, useContext, useState, useEffect } from 'react';

const TasksContext = createContext(null);

const defaultTasks = [
  {
    id: 1,
    title: 'Fix login bug',
    assignee: 'Liuba',
    status: 'todo',
    createdAt: '2026-04-10',
    dueDate: '2026-04-20',
    note: 'Fix authentication issue in login form',
  },
  {
    id: 2,
    title: 'Create REST API',
    assignee: 'Karina',
    status: 'in-progress',
    createdAt: '2026-04-11',
    dueDate: '2026-04-25',
    note: 'Develop REST API for user management',
  },
  {
    id: 3,
    title: 'Update UI design',
    assignee: 'Mykola',
    status: 'done',
    createdAt: '2026-04-08',
    dueDate: '2026-04-15',
    note: 'Improve dashboard UI with Tailwind',
  },
  {
    id: 4,
    title: 'Write unit tests',
    assignee: 'Alex',
    status: 'todo',
    createdAt: '2026-04-12',
    dueDate: '2026-04-22',
    note: 'Add tests for reducers and services',
  },
  {
    id: 5,
    title: 'Optimize database queries',
    assignee: 'Mila',
    status: 'in-progress',
    createdAt: '2026-04-09',
    dueDate: '2026-04-18',
    note: 'Improve performance of SQL queries',
  },
];

const defaultAssignees = ['Mykola', 'Liuba', 'Karina', 'Alex', 'Mila'];

export function TasksProvider({ children }) {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('tasks_data');
    return savedTasks ? JSON.parse(savedTasks) : defaultTasks;
  });

  const [assignees, setAssignees] = useState(() => {
    const savedAssignees = localStorage.getItem('assignees_data');
    return savedAssignees ? JSON.parse(savedAssignees) : defaultAssignees;
  });

  const [status, setStatus] = useState('all');
  const [assignee, setAssignee] = useState('all');

  useEffect(() => {
    localStorage.setItem('tasks_data', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('assignees_data', JSON.stringify(assignees));
  }, [assignees]);

  let filteredTasks = tasks;

  if (status !== 'all') {
    filteredTasks = filteredTasks.filter((task) => task.status === status);
  }

  if (assignee !== 'all') {
    filteredTasks = filteredTasks.filter((task) => task.assignee === assignee);
  }

  function addTask(newTask) {
    setTasks((prevTasks) => [...prevTasks, newTask]);

    if (!assignees.includes(newTask.assignee)) {
      setAssignees((prevAssignees) => [...prevAssignees, newTask.assignee]);
    }
  }

  function updateTask(updatedTask) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === updatedTask.id ? updatedTask : task,
      ),
    );

    if (!assignees.includes(updatedTask.assignee)) {
      setAssignees((prevAssignees) => [...prevAssignees, updatedTask.assignee]);
    }
  }

  return (
    <TasksContext.Provider
      value={{
        tasks,
        filteredTasks,
        status,
        setStatus,
        assignee,
        setAssignee,
        addTask,
        updateTask,
        assignees,
      }}
    >
      {children}
    </TasksContext.Provider>
  );
}

export function useTasks() {
  return useContext(TasksContext);
}
