import { useState } from "react";

function Properties() {

  const [properties] = useState([
    { name: "Sunrise PG", area: "Hinjewadi" },
    { name: "Green Stay", area: "Baner" },
    { name: "Comfort PG", area: "Wakad" }
  ]);

  return (

    <div style={{ padding: "40px" }}>

      <h1>All Properties</h1>

      {properties.map((property, index) => (

        <div key={index} style={{ marginTop: "10px" }}>
          {property.name} - {property.area}
        </div>

      ))}

    </div>

  );

}

export default Properties;