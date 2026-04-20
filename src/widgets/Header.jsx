import IconMoon from '../assets/icons/IconMoon';
import IconSun from '../assets/icons/IconSun';
import Button from '../shared/Button';
import IconPerson from '../assets/icons/IconPerson'
function Header({mode, toggleMode}) {
  
  return (
    <div>
      <p>Task Management</p>
      <Button onClick={toggleMode}>
        {mode === 'day' ? <IconMoon  /> : <IconSun />}
      </Button>
      {/* <Button>
        <IconPerson name={'Liuba'}/> 
         мб имя рядм с пропса или бд, мб отрокется просиль с
        канбаном 
      </Button> */}
    </div>
  );
}

export default Header;
