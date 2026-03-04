import axios from 'axios'
import React, { useEffect, useState } from 'react'
import UserCard from './UserCard'

const UserList = () => {

    const [users, setUsers] = useState([])

    useEffect(() => {axios.get("https://jsonplaceholder.typicode.com/users")
        .then((res) => setUsers(res.data))  
        .catch((error) => console.log(error))
  }, [])

  return (
    <div className='d-flex flex-wrap justify-content-center gap-3 mt-4'>
        {users.map((user) => (
            <UserCard key={user.id} user={user} />
        ))}
    </div>
  )
}

export default UserList