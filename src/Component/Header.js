import { Link } from "react-router-dom"
import { FiSun } from "react-icons/fi";


function Header() {
    return (

        <div className="bg-[#1e232e] ">
            <div className=" text-white h-24 flex items-center  justify-around ">

                <div className="flex gap-[80px]">
                    <img src="https://startup.demo.nextjstemplates.com/images/logo/logo.svg" alt="Logo"></img>






                    <nav className="flex gap-8 ">
                        <Link to="/" className="text-weight-400 hover:text-white transition duration-300 text-lg">Home</Link>
                        <Link to="/about" className="text-gray-400 hover:text-white transition text-lg">About</Link>
                        <Link to="/Blog" className="text-gray-400 hover:text-white transition text-lg">Blog</Link>
                        <Link to="/Support" className="text-gray-400 hover:text-white transition text-lg">Support</Link>
                        <Link to="/Pages" className="text-gray-400 hover:text-white transition text-lg">Pages <span className="text-sm">▼</span></Link>
                    </nav>
                </div>

                <div className="flex gap-8 items-center">

                    <button className="text-white hover:text-gray-500 text-lg">Singn In</button>
                    <button className="bg-[#4a6cf7]  text-white p-[10px] px-9 text-lg ">Singn Up</button>
                    <FiSun className="text-gray-300 text-2xl" />
                    
                </div>

            </div>
        </div>
    );
}

export default Header;