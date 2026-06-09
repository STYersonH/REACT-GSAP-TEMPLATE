import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="w-full h-screen flex justify-center items-center bg-white">
        <p>UN TEXTO RANDOM</p>
      </div>
    </>
  );
}

export default App;
