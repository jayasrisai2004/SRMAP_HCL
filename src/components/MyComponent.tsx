import React from "react";

const MyComponent = () => {
  return (
    <div className="text-center">
      <div className="dropdown">
        <button
          className="btn btn-secondary dropdown-toggle"
          type="button"
          data-bs-toggle="dropdown"
        >
          Dropdown link
        </button>

        <ul className="dropdown-menu">
          <li><a className="dropdown-item" href="#">Action</a></li>
          <li><a className="dropdown-item" href="#">Another action</a></li>
          <li><a className="dropdown-item" href="#">Something else</a></li>
        </ul>
      </div>
    </div>
  );
};

export default MyComponent;