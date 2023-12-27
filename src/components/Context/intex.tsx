import { createContext, useState, ReactNode } from 'react';
import { MyContext } from '../../interfaces/Interfaces';



export const CreateContext = createContext({
    // value: false,
    // setValue: () => false,
    // openDropDown: false,
    // setOpenDropDown: 
} as MyContext);

interface ContextProviderProps {
  children: ReactNode;
}

const ContextProvider = ({ children }: ContextProviderProps)=> {
  const [value, setValue] = useState<boolean>(false);
  const [openDropDown, setOpenDropDown] = useState<boolean>(false);
  const [creditsVal, setCreditsVal] = useState<string | null>(
    localStorage.getItem('credits')
  );

  return (
    <CreateContext.Provider
      value={{ value, setValue, openDropDown, setOpenDropDown, creditsVal, setCreditsVal }}
    >
      {children}
    </CreateContext.Provider>
  );
};

export default ContextProvider;
