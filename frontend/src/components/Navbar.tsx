/** -------------------------MODULES------------------------- **/
import React, { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import ShoppingNav from "./ShoppingNav";
import { useAuth } from "@clerk/react";
import { useAdmin } from "../context/AdminContext";

/** -------------------------COMPONENTS------------------------- **/

/** -------------------------STYLES------------------------- **/

/** -------------------------INTERFACES------------------------- **/

/** -------------------------META------------------------- **/


/** -------------------------COMPONENT------------------------- **/
const Navbar = (): React.JSX.Element => {
	/** -------------------------VARIABLES------------------------- **/

	/** -------------------------STATE------------------------- **/
	const [isNavOpen, setIsNavOpen] = useState<boolean>(false);
	const location = useLocation();
	const { isAdminSubdomain } = useAdmin();
	const { isSignedIn } = useAuth();

	/** -------------------------FUNCTIONS------------------------- **/
	const toggleIsNavOpen = () => {
		setIsNavOpen(!isNavOpen);
	};

	/** -------------------------EFFECTS------------------------- **/

	if (!isAdminSubdomain || (isAdminSubdomain && isSignedIn)) {
		return (
			<div className='relative grid grid-cols-3 w-full h-fit justify-center items-center py-12 bg-white xl:flex xl:flex-col xl:h-fit xl:py-8 xl:max-h-70'>
				{/* Hamburger Menu */}
				<div
					id='navIcon'
					className='art place-self-start ms-8 w-6 h-4 top-12 left-12  z-9998 [&_span]:bg-light-gray [&_span]:w-full [&_span]:h-0.5 [&_span]:rounded [&_span]:origin-center overflow-clip xl:hidden'
					onClick={toggleIsNavOpen}>
					<div className='relative w-full h-full flex flex-col items-center justify-center gap-y-1'>
						<span className={`${isNavOpen ? "me-12" : "me-0"} absolute top-0 duration-300`}></span>
						<span className={`${isNavOpen ? "rotate-45" : "rotate-0"} absolute center duration-500`}></span>
						<span className={`${isNavOpen ? "-rotate-45" : "rotate-0"} absolute center duration-500`}></span>
						<span className={`${isNavOpen ? "ms-12" : "ms-0"} absolute bottom-0 duration-300`}></span>
					</div>
				</div>
				<a href={isAdminSubdomain ? "/admin/" : "/"}>
					<img
						src='/assets/logo_header.png'
						alt='Novo Header'
						className='justify-self-center h-20 w-auto xl:h-24 xl:mb-4'
					/>
				</a>
				<div
					className={`
					absolute z-999 top-0 h-screen bg-brown w-full flex flex-col items-center gap-x-6 font-light text-light-gray justify-center duration-300 ${!isNavOpen ? "opacity-0 xl:opacity-100" : "opacity-100"} [&_a]:h-fit [&_a]:py-4 [&_a]:w-full [&_a]:flex [&_a]:justify-center [&_a]:px-4 [&_a]:text-3xl xl:border-none xl:gap-x-4 xl:relative xl:w-1/4 xl:grid xl:grid-cols-4 xl:[&_a]:col-span-1 xl:[&_a]:place-self-center xl:top-0 xl:text-sm xl:[&_a]:w-fit ${isNavOpen ? "" : "hidden"}`}>
					<div>
						<div className='flex justify-center text-center'>
							{/* LINKS */}
							<NavLink
								onClick={toggleIsNavOpen}
								to={isAdminSubdomain ? "/admin/shop" : "shop"}
								className={`font-light ${location.pathname === "/shop" ? "font-bold" : ""}`}>
								Shop
							</NavLink>
						</div>
						<div className='flex justify-center text-center'>
							<NavLink
								onClick={toggleIsNavOpen}
								to={isAdminSubdomain ? "/admin/about" : "about"}
								className={`font-light ${location.pathname === "/about" ? "font-bold" : ""}`}>
								About
							</NavLink>
						</div>

						<div className='flex justify-center text-center'>
							<NavLink
								onClick={toggleIsNavOpen}
								to={isAdminSubdomain ? "/admin/gallery" : "gallery"}
								className={`font-light ${location.pathname === "/gallery" ? "font-bold" : ""}`}>
								Gallery
							</NavLink>
						</div>

						<div className='flex justify-center text-center'>
							<NavLink
								onClick={toggleIsNavOpen}
								to={isAdminSubdomain ? "/admin/contact" : "contact"}
								className={`font-light ${location.pathname === "/contact" ? "font-bold" : ""}`}>
								Contact
							</NavLink>
						</div>

						{/* Admin Settings Cog */}
						{isAdminSubdomain && isSignedIn && isNavOpen && (
							<NavLink
								onClick={toggleIsNavOpen}
								to={"/admin/settings"}
								className={`font-light ${location.pathname === "/settings" ? "font-bold" : ""}`}>
								Settings
							</NavLink>
						)}
					</div>
				</div>
				<ShoppingNav></ShoppingNav>
			</div>
		);
	} else {
		return <></>;
	}
};
export default Navbar;
