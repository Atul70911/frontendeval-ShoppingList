import React, { useEffect, useState } from "react";

import "./App.css";
import Input from "./components/Input";
import List from "./components/List";

function App() {
  const baseURL = import.meta.env.VITE_API_BASE_URL;
  const [list,setList]=useState([]);
  return (
    <div className="page">
      <h1 className="title">Shopping List</h1>
      <Input baseURL={baseURL} list={list} setList={setList} />
      <List list={list} setList={setList} />
    </div>
  );
}
export default App;
