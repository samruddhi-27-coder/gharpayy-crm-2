import { useState } from "react";

function Leads() {

  const [leads] = useState([
    { name: "Rahul", phone: "9876543210" },
    { name: "Priya", phone: "9123456789" },
    { name: "Aman", phone: "9988776655" }
  ]);

  return (

    <div style={{ padding: "40px" }}>

      <h1>All Leads</h1>

      {leads.map((lead, index) => (

        <div key={index} style={{ marginTop: "10px" }}>
          {lead.name} - {lead.phone}
        </div>

      ))}

    </div>

  );

}

export default Leads;