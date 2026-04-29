import React, { useReducer, useState } from "react";

const Count = () => {
  const CountReducer = (state, action) => {
    switch (action.type) {
      case "Increase":
        return state + 1;
      case "Decrease":
        return state > 0 ? state - 1 : state;
      default:
        return state;
    }
  };

  const [state, dispatch] = useReducer(CountReducer, 0);
  console.log(state);
  return (
    <div>
      <button className="btn0" onClick={() => dispatch({ type: "Increase" })}>
        Increase
      </button>
      {state}
      <button className="btn0" onClick={() => dispatch({ type: "Decrease" })}>
        Decrease
      </button>
    </div>
  );
};

export default Count;
