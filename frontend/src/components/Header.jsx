import { useNavigate } from "react-router-dom";
import { useState } from 'react';
import '../styles/Header.css';

function Header({ method }) {

    const [isNavOpen, setIsNavOpen] = useState(false);
    const Navigate = useNavigate();

    const handleNavigation = (path) => {
        Navigate(path);
        setIsNavOpen(false);
    }
    


        return (
            <div className="header">
                <nav className="navbar sticky-top navbar-expand-lg navbar-dark">
                    <div className="container-fluid">

                        <a className="navbar-brand mb-0 h1" href="" onClick={() => handleNavigation('/')}>MapMyTrip</a>

                        <button className="navbar-toggler" type="button" onClick={() => (setIsNavOpen(!isNavOpen))} aria-label="Toggle navigation">
                            <i className="fa-regular fa-bars"></i>
                        </button>

                        <div className={`collapse navbar-collapse ${isNavOpen ? 'show' : ''}`} id="navbarSupportedContent">
                            <ul className="navbar-nav ms-auto">
                                <li className='nav-item'>
                                    <a href="" className="btn post-trip btn-primary btn-lg active" role="button" aria-pressed="true" onClick={() => handleNavigation('/create-trip')}> Post Trip </a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" href="" onClick={() => { handleNavigation('/') }}>Home </a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" href="" onClick={() => { handleNavigation('/myprofile') }}>Profile</a>
                                </li>

                                
                                <li className="nav-item">
                                    {method === 'logout' && <a href="" className="btn sign-up btn-primary btn-lg active" role="button" aria-pressed="true" onClick={() => { handleNavigation('/logout') }}>Sign Out</a>}
                                    {method === 'signup' && <a href="" className="btn sign-up btn-primary btn-lg active" role="button" aria-pressed="true" onClick={() => { handleNavigation('/register') }}>Sign Up</a>}
                                
                            </li>
                        </ul>
                    </div>
            </div>
                </nav >
            </div >
        )
    }



export default Header;