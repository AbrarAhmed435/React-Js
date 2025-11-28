import { useState,useEffect } from "react";

const UseWindowSize=()=>{
    const [windowSize,setWindowSize]=useState({
        width:undefined,
        height:undefined,
    });
    

    useEffect(()=>{
           
        const handleResize=()=>{
            setWindowSize({
                width:window.innerWidth,
                height:window.innerHeight
            });
        }
        handleResize();

        window.addEventListener('resize',handleResize);

        const cleanUp=()=>{
            console.log('runs if a useEffect dep Changes');
            window.removeEventListener('resize',handleResize);
        }

        return cleanUp;


    },[])

    return windowSize;
}

export default UseWindowSize;