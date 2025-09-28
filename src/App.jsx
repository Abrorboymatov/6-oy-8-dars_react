
import React, { useContext, useRef } from "react";
// import Child from "./child";
// import { UserContext } from "./p"

import { UserContext } from "./user-provider";
import { TodoContext } from "./todo-provider";
import Card from "./card";

const App = () => {
  const { name, setName } = useContext(UserContext);
  const { state, dispatch } = useContext(TodoContext);
  const ref = useRef();
  const submit = (e) => {
    e.preventDefault();
    const newObj = {
      id: state.data[state.data.length - 1]?.id + 1 || 1,
      text: ref.current.value,
    };
    dispatch({ type: "ADD_TODO", payload: newObj });
    ref.current.value = "";
  };
     
  return (
    <div className="w-[50%] m-auto">
      <form onSubmit={submit} className="flex items-center">
        <input
          ref={ref}
          type="text"
          className="w-full border-[black] border-1 h-[35px] rounded-[8px] my-5 p-2"
        />
        <button className="w-[150px] h-[35px] bg-[blue] rounded-[8px]">
          Added
        </button>
      </form>
      {state.data.map((value) => (
        <Card {...value} dispatch={dispatch} key={value.id} />
      ))}
    </div>
  );
};

export default App;
