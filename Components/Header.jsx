import { Link } from 'react-router-dom'
import logo from '../assets/react.svg'
import './Header.css'

function Header(){
    return(
        <div className="header">
            <Link to={'/'}><img src={logo} alt='Logo' className='logo'/></Link>
            <p className='appName'>Quiz App</p>
            <Link className="pro" to={'/profile'}>Profile</Link>
        </div>
    )
}
export default Header