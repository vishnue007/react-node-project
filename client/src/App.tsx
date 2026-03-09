import { useEffect, useState } from "react";
import './App.css'

function App() {
    const [data, setData] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/users")
      .then(res => res.json())
      .then(data => setData(data));
  }, []);

  return (
    <>
      <h1>User List</h1>

      {data.map((user: { id: number; name: string; phone: string; email: string; }) => (
        <div key={user.id}>
          <p>Name: {user.name}</p>
          <p>Phone: {user.phone}</p>
          <p>Email: {user.email}</p>
        </div>
      ))}
    </>
  )
}

export default App;