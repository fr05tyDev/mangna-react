import { Outlet } from "react-router-dom"

import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

const MainLayout = () => {
    return (
        <div className="layout">
            {/* Navbar */}
            <Navbar/>

            {/* Content */}
            <main className="content">
                <div className="container">
                    <div className="content__wrapper">
                        <Outlet/>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <Footer/>
        </div>
    )
}

export default MainLayout