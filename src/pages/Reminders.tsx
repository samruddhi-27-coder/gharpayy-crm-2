import { useState } from "react";

function Reminders() {

  const [lead, setLead] = useState("");
  const [date, setDate] = useState("");
  const [reminders, setReminders] = useState<any[]>([]);

  function addReminder() {

    const newReminder = {
      lead,
      date
    };

    setReminders([...reminders, newReminder]);

    setLead("");
    setDate("");
  }

  return (

    <div style={{ padding: "40px" }}>

      <h2>Follow-Up Reminders</h2>

      <input
        placeholder="Lead Name"
        value={lead}
        onChange={(e) => setLead(e.target.value)}
      />

      <br /><br />

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <br /><br />

      <button onClick={addReminder}>
        Add Reminder
      </button>

      <hr />

      {reminders.map((r, index) => (
        <div key={index}>
          {r.lead} → {r.date}
        </div>
      ))}

    </div>

  );

}

export default Reminders;