import React, { useContext, useState } from 'react'
import Usercont from '../context/usercont'
import Profile from './profile';
function Login() {
    const [u,setun]=useState('');
    const [p,setpass]=useState('');
    const {setu}=useContext(Usercont);
    function submit(e){
        e.preventDefault();
        setu({u,p});
        console.log("submitted", u, p);
    }
  return (
    <div>
      <h1>Login</h1> <br />
      <form action="">
      <input type="text" placeholder='uname' value={u} onChange={(e)=>setun(e.target.value)}/>
      <br />
      <input type="text" placeholder='password' value={p}  onChange={(e)=>setpass(e.target.value)}/>
      <br />
      <button type="button" onClick={submit}>Submit</button></form>
      <Profile/>
    </div>
  )
}

export default Login
