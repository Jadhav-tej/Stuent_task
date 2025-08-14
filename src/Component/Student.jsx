import React, { useEffect, useState } from 'react'
import axios from 'axios'
function Student() {
    const [id,setId]=useState("")
    const[name,setName]=useState("")
    const[email,setEmail]=useState("")
    const[password,SetPassword]=useState("")


    


    function handlesubmit(e){
        e.preventDefault()

        const postdata= async()=>{
        await axios.post("http://localhost:3000/api/info",{
          id,name,email,password  
        })
    }
    
    postdata()
    }

  return (
    <>
        <div > 
            <h1>Studnet Info</h1>
            <form onSubmit={handlesubmit}>
            <label> Student ID</label>
            <input type="number" value={id} placeholder='Enter ID' onChange={(e)=>setId(e.target.value)} /><br></br>

            <label> Student Name</label>
            <input type="text" value={name} placeholder='Enter name'onChange={(e)=>setName(e.target.value)} /><br></br>

            <label> Enter Email</label>
            <input type="email" value={email} placeholder='Enter Email'onChange={(e)=>setEmail(e.target.value)} /><br></br>

            <label> Student Password</label>
            <input type="number" value={password} placeholder='Enter password'onChange={(e)=>SetPassword(e.target.value)} /><br></br>

            <button type='submit'>Submit</button>
            </form>
        </div>

            <h1></h1>
    </>
  )
}

export default Student