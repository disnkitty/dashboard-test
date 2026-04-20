import DashBoard from './pages/DashBoard';
import { useState } from 'react';
import { TasksProvider } from './context/TasksContext';

function App() {
  const [mode, setMode] = useState('day');

  function toggleMode() {
    setMode((prev) => (prev === 'day' ? 'night' : 'day'));
  }

  return (
    <TasksProvider>
      <div className={`${mode === 'day' ? 'bc-white' : 'bc-black'}`}>
        <DashBoard mode={mode} toggleMode={toggleMode} />
      </div>
    </TasksProvider>
  );
}

export default App;
