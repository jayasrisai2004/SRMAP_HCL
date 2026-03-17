// import MyComponent from "./components/MyComponent";

import { Fragment } from "react/jsx-runtime";
import TaskComponent from "./components/TaskComponent";
import ExerciseComponent from "./components/ExerciseComponent";
import MyComponent from "./components/MyComponent";



const App = () => {
  return (
    <div className="container mt-5">
      <h1 className="text-center mb-5">My First Component</h1>

      <div className="row justify-content-center g-4">
        
        {/* Card */}
        <div className="col-md-4 d-flex justify-content-center">
          <TaskComponent />
        </div>

        {/* Dropdown */}
        <div className="col-md-4 d-flex justify-content-center align-items-center">
          <MyComponent />
        </div>

        {/* List */}
        <div className="col-md-4">
          <ExerciseComponent />
        </div>

      </div>
    </div>
  );
};

export default App;