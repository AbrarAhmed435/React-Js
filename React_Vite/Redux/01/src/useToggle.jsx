import { useState } from "react";

const useToogle=(defaultVal)=>{
    const [value,setValue]=useState(defaultVal);

    function toggleValue(val){
        if(typeof val!=='boolean'){
            setValue(!value);
        }else{
            setValue(val);
        }
    }
    return [value,toggleValue];
}

export default useToogle;