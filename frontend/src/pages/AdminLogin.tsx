/** -------------------------MODULES------------------------- **/
import React from "react";
import { SignIn } from "@clerk/react";
import { Link } from "react-router-dom";

/** -------------------------COMPONENTS------------------------- **/

/** -------------------------STYLES------------------------- **/

/** -------------------------INTERFACES------------------------- **/

const Component = (): React.JSX.Element => {
	/** -------------------------STATE------------------------- **/

	/** -------------------------FUNCTIONS------------------------- **/

	/** -------------------------EFFECTS------------------------- **/

	return (
		<div className='flex justify-center items-center h-full w-full px-8 py-8  '>
			<Link to={'/'}>Leave Admin Site</Link>	
			<SignIn></SignIn>
		</div>
	);
};
export default Component;
