import { useState } from "react";

let leadsList: any[] = [];

function AddLead() {

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  function handleAddLead() {

    const lead = {
      name: name,
      phone: phone
    };

    leadsList.push(lead);

    console.log("All Leads:", leadsList);

    alert("Lead Added Successfully");

    setName("");
    setPhone("");
  }

  return (

    <div style={{ padding: "40px" }}>

      <h1>Add Lead</h1>

      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e)=>setName(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Phone"
        value={phone}
        onChange={(e)=>setPhone(e.target.value)}
      />

      <br /><br />

      <button onClick={handleAddLead}>
        Add Lead
      </button>

    </div>

  );

}

export default AddLead;