import DashBoard from './pages/DashBoard';
import { useState } from 'react';
import { TasksProvider } from './context/TasksContext';

function App() {
  const [mode, setMode] = useState('day');
  const isDark = mode === 'night';

  function toggleMode() {
    setMode((prev) => (prev === 'day' ? 'night' : 'day'));
  }

  return (
    <TasksProvider>
      <div className={isDark ? 'dark' : ''}>
        <div className="min-h-screen bg-slate-100 text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
          <DashBoard mode={mode} toggleMode={toggleMode} />
        </div>
      </div>
    </TasksProvider>
  );
}

export default App;
