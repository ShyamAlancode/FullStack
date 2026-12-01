import { useState } from "react";

function ChildInput({ onSendData }) {
  const [text, setText] = useState("");

  const handleSend = () => {
    if (!text.trim()) return;
    onSendData(text); // Sends data up to parent
    setText("");
  };

  return (
    <div style={{ margin: "12px 0", padding: "12px", border: "1px solid #ccc" }}>
      <h4>Child Component</h4>
      <input
        type="text"
        placeholder="Type message for parent..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={handleSend} style={{ marginLeft: "8px" }}>
        Send to Parent
      </button>
    </div>
  );
}

export default ChildInput;