function Notifications() {

  const notifications = [
    "New lead assigned",
    "Visit scheduled tomorrow",
    "Booking confirmed"
  ];

  return (

    <div style={{ padding: "40px" }}>

      <h2>Notifications</h2>

      {notifications.map((note, index) => (
        <div key={index}>
          🔔 {note}
        </div>
      ))}

    </div>

  );

}

export default Notifications;