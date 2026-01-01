import React from 'react'
import { Check ,X } from 'lucide-react';
import "./List.css";

const List = ({list,setList}) => {
    const handleRemove=(e)=>{
        setList((prev)=>prev.filter((item)=>item!=e));
    };

  return (
    <div className="list">
        {list.length!==0 && list.map((e,idx)=>(
            <div className="listRow" key={`${e}-${idx}`} >
                <button className="iconBtn" type="button" aria-label="Done">
              <Check size={18} />
            </button>
            <h2 className="listText">{e}</h2>

             <button
              className="iconBtn danger"
              type="button"
              aria-label="Remove"
             onClick={()=>handleRemove(e)}
            >
              <X size={18} />
            </button>
            </div>
           
        ))}
    </div>
  )
}

export default List