import React, {createContext, useReducer } from "react";


export const TodoContext = createContext({});

const TodoContextProvider = ({ children }) => {
  const initialState = {
    data: [],
  };

  const reducer = (state, action) => {
    switch (action.type) {
      case "ADD_TODO":
        return {
          ...state,
          data: [...state.data, action.payload],
        };
        case "UPDATE_TODO":
          return {
            ...state,
            data: state.data.map((todo) =>
              todo.id === action.payload.id ? { ...todo, text: action.payload.text } : todo
            ),
          };
      case "REMOVE_TODO":
        return {
          ...state,
          data: state.data.filter((value) => value.id !== action.payload),
        };
      default:
        return state;
    }
  };

  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <TodoContext.Provider value={{ state, dispatch }}>
      {children}
    </TodoContext.Provider>
  );
};

export default TodoContextProvider;
