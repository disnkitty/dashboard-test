// import { useTasks } from '../../../context/TasksContext';
// import TaskForm from './TaskForm';

// function CreateTask() {
//   const context = useTasks();

//   if (!context) {
//     return <div>Loading...</div>;
//   }

//   const { assignees, addTask } = context;

//   function handleCreate(formData) {
//     const payload = {
//       id: Date.now(),
//       createdAt: new Date().toISOString().split('T')[0],
//       ...formData,
//     };
//     addTask(payload);
//   }

//   return (
//     <TaskForm
//       key="create"
//       mode="create"
//       onSubmit={handleCreate}
//       assignees={assignees}
//     />
//   );
// }

// export default CreateTask;
