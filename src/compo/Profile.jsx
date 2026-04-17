import React,{useContext} from 'react'
import Usercont from '../context/usercont'
function Profile() {
  const {u}=useContext(Usercont)
  if(!u)  return <h2>please login</h2>
  return <div>Welcome {u.u}</div>
}

export default Profile
