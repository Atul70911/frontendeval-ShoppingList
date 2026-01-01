import React, { useEffect, useState } from "react";
import "./Input.css";

const Input = ({ baseURL ,list, setList }) => {
  const [food, setFood] = useState("");
  const [data, setData] = useState([]);
    const handleListAddition=(e)=>{
        
        setList((prev)=>[...prev,e]);
        
    }
  useEffect(() => {
    if (!baseURL || !food.trim()) return;

    const fetchFood = async () => {
      const url = `${baseURL}/${encodeURIComponent(food.trim())}`;
      const res = await fetch(url);
      const json = await res.json();
      setData(json);
    };
    console.log(list);
    fetchFood();
  }, [food, baseURL,list]);

  return (
    <form className="inputForm" onSubmit={(e) => e.preventDefault()}>
      <input
        className="inputBox"
        value={food}
        onChange={(e) => setFood(e.target.value)}
        placeholder="Enter Item"
      />

      {data.length !== 0 &&
        data.map((e) => (
          <h2 className="resultText" onClick={()=>handleListAddition(e)} key={e.id ?? e}>
            {e}
          </h2>
        ))}

     
    </form>
  );
};

export default Input;
