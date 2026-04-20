import Button from '../../../shared/Button';
import IconGrid from '../../../assets/icons/IconGrid';
import IconList from '../../../assets/icons/IconList';

function ViewMode({ tasksAmount, onChange }) {
  return (
    <div>
      {/* <p>Showing {tasksAmount} tasks</p>  */}
      <p>Showing 10 tasks</p>
      <div>
        <p>Group by:</p>
        <Button onClick={()=>onChange('grid')}>
          <IconGrid />
        </Button>
        <Button onClick={()=>onChange('list')}>
          <IconList />
        </Button>
      </div>
    </div>
  );
}

export default ViewMode;
