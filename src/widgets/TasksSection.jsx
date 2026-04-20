import Filters from '../features/tasks/components/Filters';
import { useState } from 'react';
import ViewMode from '../features/tasks/components/ViewMode';
import Tasks from '../features/tasks/components/Tasks';
import CreateTask from '../features/tasks/components/CreateTask';
import SearchInput from '../features/tasks/components/SearchInput';

function TasksSection() {
    const [searchQuery, setSearchQuery] = useState('');
  return (
    <div>
      <SearchInput onSearch={setSearchQuery} />
      <Filters />
      <CreateTask />
      <Tasks searchQuery={searchQuery}/>
    </div>
  );
}

export default TasksSection;
