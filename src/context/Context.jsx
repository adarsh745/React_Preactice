

import React, { createContext, useContext, useState, useEffect } from 'react';

const Store = createContext(null);

export default function ContextProvider({ children }) {
  const [data, setData] = useState(27);

  function Create() {
    console.log("This is Create function from ContextAPI");
  }

  // useEffect(() => {
  //   Create();
  // }, []);

  return (
    <Store.Provider value={{ data, Create }}>
      {children}
    </Store.Provider>
  );
}

export const useContextApi = () => {
  const contextApi = useContext(Store);
  if (!contextApi) {
    throw new Error("Store context not found");
  }
  return contextApi;
};




