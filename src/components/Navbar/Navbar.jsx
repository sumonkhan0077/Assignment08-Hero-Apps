import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import React from "react";
import { NavLink } from "react-router";
import '../../index.css'
import logo from "../../assets/logo.png";

const Navbar = () => {
  return (
    <div className="max-w-[1280px]  mx-auto">
      <div className="navbar bg-base-100 shadow-sm">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <NavLink className="ml-2" to='/'>
                Home
              </NavLink>
              <NavLink className="ml-2" to="/apps">
                Apps
              </NavLink>
              <NavLink className="ml-2" to="/installation">
                Installation
              </NavLink>
            </ul>
          </div>
          <a className=" flex items-center gap-1 btn-ghost text-xl"> <img className="w-9 h-9" src={logo} alt="rtfgfdg" />HERO.IO</a>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className=" ">
            <NavLink className="ml-2" to="/">
              Home
            </NavLink>
            <NavLink className="ml-2" to="/apps">
              Apps
            </NavLink>
            <NavLink className="ml-2" to="/installation">
              Installation
            </NavLink>
          </ul>
        </div>
        <div className="navbar-end">
          <a
            className="btn text-white bg-linear-to-br from-[#6918da] to-[#9F62F2]"
            href="https://github.com/sumonkhan0077"
            target="blank"
          >
            <FontAwesomeIcon icon={faGithub} /> Contribute
          </a>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
