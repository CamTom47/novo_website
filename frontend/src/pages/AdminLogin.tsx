/** -------------------------MODULES------------------------- **/
import React from "react";
import { SignIn } from "@clerk/react";
import { Link } from "react-router-dom";
const signInRedirect = import.meta.env.VITE_CLERK_SIGN_IN_FORCE_REDIRECT_URL;

/** -------------------------COMPONENTS------------------------- **/

/** -------------------------STYLES------------------------- **/

/** -------------------------INTERFACES------------------------- **/

const Component = (): React.JSX.Element => {
	/** -------------------------STATE------------------------- **/

	/** -------------------------FUNCTIONS------------------------- **/

	/** -------------------------EFFECTS------------------------- **/

	return (
		<div className='flex flex-col gap-y-12 justify-center items-center h-full w-full px-8 py-8  '>
			<Link to={"/"} className='border border-light-gray text-light-gray  p-2 rounded-sm '>
				Leave Admin Site
			</Link>
			<SignIn fallbackRedirectUrl={signInRedirect}></SignIn>
		</div>
	);
};
export default Component;
