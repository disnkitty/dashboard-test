import Header from "../widgets/Header"
import TasksSection from "../widgets/TasksSection"
function DashBoard({mode, toggleMode }) {

    return (
        <div>
            <Header mode={mode} toggleMode={toggleMode}/>
            <TasksSection/>
        </div>
    )
}

export default DashBoard
