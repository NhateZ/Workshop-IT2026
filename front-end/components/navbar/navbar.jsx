import Button from '../button/button'
import './navbar.css'
import logoImage from "../../src/assets/Logo_IT.svg"

export default function Navbar() {

    return (
        <div className="navbar-wrapper">
            <div className="logo-wrapper">Vlog<img src={logoImage}/></div>
            <div className="button-wrapper">
                <Button text={'Login'} styleType={'navbar-container'} />
                <Button text={'Register'} styleType={'navbar-container'} />

            </div>
        </div>
    )
}