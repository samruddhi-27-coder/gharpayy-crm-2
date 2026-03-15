import { useState } from "react";

function Zones() {

  const [zone, setZone] = useState("");
  const [zones, setZones] = useState<any[]>([]);

  function addZone() {

    const newZone = {
      zone
    };

    setZones([...zones, newZone]);

    setZone("");
  }

  return (

    <div style={{ padding: "40px" }}>

      <h2>Zone Management</h2>

      <input
        placeholder="Zone Name"
        value={zone}
        onChange={(e) => setZone(e.target.value)}
      />

      <br /><br />

      <button onClick={addZone}>
        Add Zone
      </button>

      <hr />

      {zones.map((z, index) => (
        <div key={index}>
          {z.zone}
        </div>
      ))}

    </div>

  );

}

export default Zones;