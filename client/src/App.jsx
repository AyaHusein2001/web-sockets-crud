import { useState, useEffect } from "react";
import "./App.css";
import { io } from "socket.io-client";
import { v4 as uuidv4 } from "uuid";
const socket = io("http://localhost:3000");
function App() {
  const [formInputs, setFormInputs] = useState({});
  const [crudData, setCrudData] = useState([]);
  const [isEdit, setIsEdit] = useState(false);

  const handleInput = (e) => {
    const { name, value } = e.target;
    setFormInputs((prev) => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    // run once
    socket.on("crudData", (data) => {
      setCrudData(data);
    });
  }, []);

  const handleSubmit = () => {
    socket.emit("data", { ...formInputs, id: uuidv4() });
    setFormInputs({
      name: "",
      age: "",
      phone: "",
    });
  };
  const handleEdit = () => {
    console.log(formInputs);
    socket.emit("editData", formInputs);
    setIsEdit(false);
    setFormInputs({
      name: "",
      age: "",
      phone: "",
    });
    // setFormInputs({});
  };
  const handleUpdate = (item) => {
    setFormInputs(item);
    setIsEdit(true);
  };
  const handleDelete = (id) => {
    socket.emit("deleteData", id);
  }
  return (
    <>
      <h1>Crud operations</h1>
      <div>
        <input
          value={formInputs?.name}
          onChange={handleInput}
          name="name"
          placeholder="enter name"
        />
        <input
          value={formInputs?.age}
          onChange={handleInput}
          name="age"
          placeholder="enter age"
        />
        <input
          value={formInputs?.phone}
          onChange={handleInput}
          name="phone"
          placeholder="enter phone number"
        />

        <button onClick={isEdit ? handleEdit : handleSubmit}>
          {isEdit ? "Update" : "Submit"}
        </button>

        {crudData?.map((item, i) => (
          <div key={i}>
            <p>{item.name}</p>
            <p>{item.age}</p>
            <p>{item.phone}</p>
            <button onClick={()=>handleDelete(item.id)}>Delete</button>
            <button onClick={() => handleUpdate(item)}>Update</button>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
