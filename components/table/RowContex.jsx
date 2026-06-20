import {createContext, useContext} from "react";

const RowContext = createContext();

export function RowContextProvider({children, rowVals, rowFields}){
    return(
        <RowContext.Provider value={
            {
                rowFields,
                rowVals,
            }
        }>
            {children}
        </RowContext.Provider>
    )
} 

export const UseRowContext = () => useContext(RowContext);