import { createContext,useState,useEffect } from "react";
import api from "../api/Posts";
import UseWindowSize from "../hooks/useWindowSize";
import useAxiosFetch from "../hooks/useAxiosFetch";

const DataContext = createContext({});

export const DataProvider=({children})=>{
    const [items, setItems] = useState([]);

  const { width } = UseWindowSize();

  const { data, fetchError, isLoading } = useAxiosFetch(
    "http://localhost:3500/items"
  );

  useEffect(() => {
    setItems(data);
  }, [data]);



    return (
        <DataContext.Provider value={{
            width,items,fetchError,isLoading,setItems

        }}>
        {children}
        </DataContext.Provider>
    )
}

export default DataContext;