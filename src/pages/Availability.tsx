function Availability() {

  const rooms = [
    { room: "101", status: "Vacant" },
    { room: "102", status: "Occupied" },
    { room: "103", status: "Vacant" }
  ];

  return (

    <div style={{ padding: "40px" }}>

      <h2>Availability Board</h2>

      {rooms.map((r, index) => (
        <div key={index}>
          Room {r.room} → {r.status}
        </div>
      ))}

    </div>

  );

}

export default Availability;