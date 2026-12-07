import Button from '../button/button'
import './navbar.css'
import logoImage from "../../src/assets/Logo_IT.svg"

import { Link } from 'react-router-dom'

export default function Navbar() {


    return (
        <div className="navbar-wrapper">
            <Link to='/'>
                <div className="logo-wrapper">Vlog<img src={logoImage}/></div>
            </Link>
            <div className="button-wrapper">
                <Link to='/login'>
                    <Button text={'Login'} styleType={'navbar-container'} />
                </Link>
                <Link to="/signup">
                    <Button text={'Register'} styleType={'navbar-container'} />
                </Link>
            </div>
        </div>
    )
}