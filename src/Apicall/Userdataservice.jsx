import { useEffect, useState } from "react";

function userdataservice(){
    const[userdata,setuserdata]=useState([]);

    useEffect(() => {
        const data = () =>{
            fetch("https://dummyjson.com/users").then((user) => user.json())
            .then(e) =>e.users) .then(usernew) => setuserdata(usernew)
            .catch((error)) => console.log(error)
} 

    const data = () =>{
            fetch("https://dummyjson.com/users").then((user) => user.json())
            .then(e) =>e.users) .then(usernew) => setuserdata(usernew))
            .catch((error)) => console.log(error))

    // const data = async () => {
    //     const userdata = await fetch("https://dummyjson.com/users");
    //     console.log (userdata)
    //     const result = await userdata.json();
    //     const data = await result.users;
    //     console.log("the userdata",data)
    //     setuserdata(data)
    //  }

    //  data()
    },[])

return(<>
<table>
    <thead>
        <tr>
            <th>id</th>
            <th>first name</th>
            <th>last name</th>
            <th>age</th>
        </tr>
    </thead>
    <tbody>
        {userdata.map((user) => (
            <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.firstname}</td>
                <td>{user.lastname}</td>
                <td>{user.age}</td>
            </tr>
        ))}
    </tbody>
</table>
</>);    

    
