"use client"
// type Info = {
//   id: number;
//   name: string;
//   username: string;
//   email: string;
//   phone: number;
// }

// export default async function UsersServer() {
//   const response = await fetch("https://jsonplaceholder.typicode.com/users"
//     // { cache: "no-store" }
//   );
//   const users: Info[] = await response.json();
//   // console.log(users);

//   return(
//     <ul className="p-4">
//       {users.map((user) => (
//         <li key={user.id}
//         className="text-black mb-4 p-4 w-[400px] border border-black border-dashed rounded-md"
//         >
//          <div>{user.name}</div>
//          <div>Username: {user.username}</div>
//          <div>Email: {user.email}</div>
//          <div>Phone: {user.phone}</div>
//         </li>
//       ))}
//     </ul>


//   ) 
// };

//Fetching API with Axios
import axios from "axios";
import { useEffect, useState } from "react";


interface User {
  id: number;
  name: string;
  email: string
}

export default function Users() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    axios.get<User[]>("https://jsonplaceholder.typicode.com/users")
      .then(res => setUsers(res.data));
  }, []);

  return (
    <ul className="p-4">
      {users.map(user => (
        <li key={user.id}
        className="text-black mb-4 p-4 w-[400px] border border-black border-dashed rounded-md"
        >
          <div>{user.id}</div>
          <div>{user.name}</div>
          <div>{user.email}</div>
          </li>
      ))}
    </ul>
  );
};


//Payment API Integration using PayStack (this is supposed to be done in a .ts file)
// const axios = require("axios");

// axios.post(
//   "https://api.paystack.co/transaction/initialize",
//   {
//     email: "user@email.com",
//     amount: 500000
//   },
//   {
//     headers: { Authorization: `Bearer YOUR_SECRET_KEY` }
//   }
// );




// const Users = () => {
//   const [users, setUsers] = useState([]);

//   useEffect(() => {
//     axios
//       .get("https://api.example.com/users")
//       .then((res) => {
//         setUsers(res.data);
//       })
//       .catch((err) => console.error(err));
//   }, []);

//   return (
//     <div>
//       {users.map((user) => (
//         <p key={user.id}>{user.name}</p>
//       ))}
//     </div>
//   );

//   fetch("api/users/")
//   .then(res => res.json())
//   .then(data => console.log(data))
// };

// export default function handler (req, res) {
//   res.status(200).json({
//     name: "Emmerson"
//     email: "emmerson@outlook.com"
//   })
// }

// await fetch("https://jsonplaceholder.typicode.com/todos/1", {
//   method: "POST",
//   headers: { "Content-Type": "application.json"},
//   body: JSON.stringify({ name: "Emmerson", email: "emmerson@outlook.com"})
// })



