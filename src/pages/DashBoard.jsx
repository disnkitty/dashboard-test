import Header from "../widgets/Header"
import TasksSection from "../widgets/TasksSection"
function DashBoard({mode, toggleMode }) {

    return (
        <div className="mx-auto w-full max-w-7xl px-3 py-4 sm:px-5 lg:px-6">
            <Header mode={mode} toggleMode={toggleMode}/>
            <TasksSection/>
        </div>
    )
}

export default DashBoard
