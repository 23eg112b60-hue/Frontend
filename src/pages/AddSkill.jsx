import { useState } from "react";
import axios from "axios";

function AddSkill() {
  const [skill, setSkill] = useState({
    name: "",
    userName: ""
  });

  const handleChange = (e) => {
    setSkill({ ...skill, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    await axios.post("http://localhost:8080/skills/add", skill);
    alert("Skill Added");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Add Skill</h2>

      <input name="name" placeholder="Skill Name" onChange={handleChange} /><br /><br />
      <input name="userName" placeholder="Your Name" onChange={handleChange} /><br /><br />

      <button onClick={handleSubmit}>Add</button>
    </div>
  );
}

export default AddSkill;