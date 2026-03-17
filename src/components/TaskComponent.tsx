import React from "react";

const TaskComponent = () => {
  return (
    <div className="card shadow" style={{ width: "18rem" }}>
      <img
        src="https://via.placeholder.com/300x150"
        className="card-img-top"
        alt="card"
      />
      <div className="card-body text-center">
        <h5 className="card-title">Card Title</h5>
        <p className="card-text">
          Some quick example text to build on the card title.
        </p>
        <a href="#" className="btn btn-primary">
          Go somewhere
        </a>
      </div>
    </div>
  );
};




// const TaskComponent = () => {

//     const tasks = ['Session 1', 'Session 2', 'Session 3', 'Session 4', 'Session 5'];
   

//     if(tasks.length === 0) {
//         return (        
//             <div className="card shadow" style={{ width: "18rem" }}>
                     
//                      <h1> Today's tasks</h1>
//                      <p> You don't have any tasks for today.</p>

//                 </div>

//                 )}


//     else {
//     return (

//     <div className="card shadow" style={{ width: "18rem" }}>

//       <ul className="list-group list-group-flush">
//         {tasks.map((task, index) => (
//           <li key={index} className="list-group-item">
//             {task}
//           </li>

//         ))}
//       </ul>
      
//     </div>
    
//   );
// }
// };

 export default TaskComponent;