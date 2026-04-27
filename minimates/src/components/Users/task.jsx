import React from "react";
import TaskNavBar from "./tasklist";
import TasksPage from "./taskpage";
const Task = (props) => {
  return (
    <div>
      <TasksPage {...props} />
      {/* Task list content goes here */}
    </div>
  );
}
export default Task;