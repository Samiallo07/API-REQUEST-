import { useState, useEffect, use } from 'react'
import './App.css'
function UseCard(props) {
  return (
    <div>
      <p>{props.user.name}</p>
      <p>{props.user.email}</p>
      <br />
    </div>
  )
}

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log("page loaded");
    async function fetchUsers() {
      const response = await fetch("https://jsonplaceholder.typicode.com/users");
      const resultUsers = await response.json();
      console.log(resultUsers);
    
      setUsers(resultUsers)
      setLoading(false)
      console.log(loading)
    } 
    fetchUsers();
  }, [])


  return (
    <div>
      {
        loading ? (
          <p>Loading users...</p>
        ) : (
          users.map((userItem) => {
          return <UseCard key={userItem.id} user={userItem}/>
        })
        )
      }
    </div>
  )
}
export default App