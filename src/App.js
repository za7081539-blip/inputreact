import { useState } from "react";

function App() {
  const [text, setText] = useState("");

  return (
    <div>

      <h3>What is your name? {text}</h3>
      <input
        type="text"
        placeholder="Kuch likho..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
    </div>
  );
}

export default App;