import { useEffect, useState } from "react";
import './App.css'

function App() {
    const [data, setData] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000")
      .then(res => res.text())
      .then(data => setData(data));
  }, []);

  return (
    <>
      <h1>{data}</h1>
    </>
  )
}

export default App;