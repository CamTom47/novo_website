/** -------------------------MODULES------------------------- **/
import React from "react";
import { useAuth } from "@clerk/react";
import { NavLink, useLocation } from "react-router-dom";

/** -------------------------COMPONENTS------------------------- **/
import { SignOutButton } from "@clerk/react";

/** -------------------------STYLES------------------------- **/

/** -------------------------INTERFACES------------------------- **/
interface AdminPanelProps {
	isAdminSubdomain: boolean;
}

/** -------------------------META------------------------- **/
const signOutRedirecet = import.meta.env.VITE_CLERK_SIGN_OUT_FORCE_REDIRECT_URL;

/** -------------------------COMPONENT------------------------- **/
const AdminPanel = ({ isAdminSubdomain }: AdminPanelProps): React.JSX.Element => {
	/** -------------------------VARIABLES------------------------- **/

	/** -------------------------STATE------------------------- **/

	const { isSignedIn } = useAuth();
	/** -------------------------FUNCTIONS------------------------- **/

	/** -------------------------EFFECTS------------------------- **/

	if (isAdminSubdomain && isSignedIn) {
		return (
			<div className='h-full'>
				<div className='flex flex-col justify-between py-12 text-black w-screen h-full'>
					<div className='flex flex-col items-center'>
						<div>
							<NavLink to={"/admin/drops"}>Drops</NavLink>
						</div>
					</div>
					<SignOutButton redirectUrl={signOutRedirecet} />
				</div>
			</div>
		);
	} else {
		return <></>;
	}
};
export default AdminPanel;
