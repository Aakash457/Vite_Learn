import { useState } from "react";


function Counter(){

    const [count,setcount] = useState(0); 

    const onAdd = () =>{
        setcount(count + 1)
        console.log("Add",count)
    };

    const onMinus = () =>{
        setcount(prev => (prev > 0 ? prev - 1 : 0))
        console.log("Minus",count)
    }

    return(
        <div>
            <button onClick={onAdd}>Add</button>
            <h2>{count}</h2>
            <button onClick={onMinus}>Minus</button>
        </div>
    )
}

export default Counter