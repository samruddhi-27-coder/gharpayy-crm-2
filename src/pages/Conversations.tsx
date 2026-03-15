import { useState } from "react";

function Conversations() {

  const [message, setMessage] = useState("");
  const [chat, setChat] = useState<any[]>([]);

  function sendMessage() {

    const newMessage = {
      text: message
    };

    setChat([...chat, newMessage]);

    setMessage("");
  }

  return (

    <div style={{ padding: "40px" }}>

      <h2>Conversations</h2>

      <input
        placeholder="Type message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <br /><br />

      <button onClick={sendMessage}>
        Send
      </button>

      <hr />

      {chat.map((msg, index) => (
        <div key={index}>
          {msg.text}
        </div>
      ))}

    </div>

  );

}

export default Conversations;