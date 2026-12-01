import { useState } from "react";
import ChildInput from "../components/ChildInput";

function Home() {
  const [childMessage, setChildMessage] = useState("Nothing received yet");

  return (
    <div>
      <h1>Home Page</h1>
      <p><strong>Message from Child:</strong> {childMessage}</p>
      <ChildInput onSendData={(msg) => setChildMessage(msg)} />
    </div>
  );
}

export default Home;