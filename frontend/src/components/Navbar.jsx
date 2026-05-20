import { Link, NavLink } from 'react-router-dom'

const Navbar = () => {
    return (
        <>
            <nav className="navbar">
                <div className="container">
                    <div className="navbar__wrapper">
                        <Link to="/" className="logo">
                            <i className="fa-brands fa-superpowers"></i>
                            Mangna
                        </Link>
                        <ul className="menu">
                            <li className="menu__item">
                                <NavLink
                                    to="/"
                                    className={({ isActive }) =>
                                        isActive ? "menu__link active" : "menu__link"
                                    }
                                >
                                    <i className="fa-solid fa-house"></i>
                                    Home
                                </NavLink>
                            </li>
                            <li className="menu__item">
                                <NavLink
                                    to="/calendar"
                                    className={({ isActive }) =>
                                        isActive ? "menu__link active" : "menu__link"
                                    }
                                >
                                    <i className="fa-solid fa-calendar"></i>
                                    Calendar
                                </NavLink>
                            </li>
                            <li className="menu__item">
                                <NavLink
                                    to="/notifications"
                                    className={({ isActive }) =>
                                        isActive ? "menu__link active" : "menu__link"
                                    }
                                >
                                    <i className="fa-solid fa-bell"></i>
                                    Notifications
                                </NavLink>
                            </li>
                            <li className="menu__item">
                                <NavLink
                                    to="/contact"
                                    className={({ isActive }) =>
                                        isActive ? "menu__link active" : "menu__link"
                                    }
                                >
                                    <i className="fa-solid fa-address-book"></i>
                                    Contact Us
                                </NavLink>
                            </li>
                        </ul>

                        {/* hamburger */}
                        {/* <button className="menu-toggle">
                            <i className="fa-solid fa-bars"></i>
                        </button> */}
                    </div>
                </div>
            </nav>
        </>
    )
}

export default Navbar