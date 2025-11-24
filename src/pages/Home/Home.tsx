import { Link } from 'react-router-dom'
import './Home.css'


export default function Home() {

  return (
    <>
      <h1>Home</h1>
      <Link to="/userSetting">User Setting</Link>
      <Link to="/websocket">Web Socket</Link>
    </>
  )
}
