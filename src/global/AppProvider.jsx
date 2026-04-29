import React, { useReducer } from "react";
import { AppContext } from "./AppContext";

const AppProvider = ({ children }) => {
  const initialValue = [];
  const cartReducer = (state, action) => {
    switch (action.type) {
      case "ADD_TO_CART":
        return [...state, action.payload];
    }
  };

  const [cart, dispatch] = useReducer(cartReducer, initialValue);

  return (
    <AppContext.Provider value={{ cart, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

export default AppProvider;
