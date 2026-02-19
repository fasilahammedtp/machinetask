import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "./AuthContext";

function Add() {
  const [title,setTitle] = useState("");
  const [desc,setDesc] = useState("");
  const { addBlog } = useContext(AuthContext);
  const navigate = useNavigate();

  const add = () => {
    if (!title || !desc) return;
    addBlog(title, desc);
    navigate("/list");
  };

  return (
    <div>
      <h2>Add Blog</h2>
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title.." />
      <br /><br />
      <textarea value={desc} onChange={e => setDesc(e.target.value)} placeholder="Description.." />
      <br /><br />
      <button onClick={add}>Add</button>
    </div>
  );
}

export default Add;
