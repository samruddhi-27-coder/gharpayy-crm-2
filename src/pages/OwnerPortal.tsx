function OwnerPortal() {

  const bookings = [
    { property: "Sunrise PG", room: "101", bed: "B1" },
    { property: "Green Stay", room: "102", bed: "B2" }
  ];

  return (

    <div style={{ padding: "40px" }}>

      <h2>Owner Portal</h2>

      <h3>Bookings</h3>

      {bookings.map((b, index) => (
        <div key={index}>
          {b.property} Room {b.room} Bed {b.bed}
        </div>
      ))}

    </div>

  );

}

export default OwnerPortal;