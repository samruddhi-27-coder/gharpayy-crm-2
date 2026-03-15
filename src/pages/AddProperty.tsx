import { useState } from "react";

let propertiesList: any[] = [];

function AddProperty() {

  const [name, setName] = useState("");
  const [area, setArea] = useState("");

  function handleAddProperty() {

    const property = {
      name: name,
      area: area
    };

    propertiesList.push(property);

    console.log("All Properties:", propertiesList);

    alert("Property Added Successfully");

    setName("");
    setArea("");
  }

  return (

    <div style={{ padding: "40px" }}>

      <h1>Add Property</h1>

      <input
        type="text"
        placeholder="Property Name"
        value={name}
        onChange={(e)=>setName(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Area"
        value={area}
        onChange={(e)=>setArea(e.target.value)}
      />

      <br /><br />

      <button onClick={handleAddProperty}>
        Add Property
      </button>

    </div>

  );

}

export default AddProperty;