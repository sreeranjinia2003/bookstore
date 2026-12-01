import { useEffect, useState } from "react";

const useDeBounce=(value,delay)=>{
    const [debouncedValue,setdebouncedValue]=useState(value)

useEffect(() => {
   const timer=  setTimeout(() => {
        setdebouncedValue(value)
        
    }, delay);
    return ()=>clearTimeout(timer)
}, [value,delay])

return debouncedValue


}
export default useDeBounce