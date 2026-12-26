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
			<div className='flex flex-col justify-between h-full w-full box-content"'>
				<div className='flex flex-col h-full px-8 '>
					<div className=''>
						<h3 className='text-lg font'>Settings</h3>
						<hr />
					</div>
					<div className='flex flex-col justify-between items-center pb-12 py-4 text-black h-full'>
						<div className='flex flex-col items-start w-full'>
							<NavLink to={"/admin/drops"} className='text-lg'>
								Drops
							</NavLink>
						</div>
						<div className='border border-light-gray min-w-60 w-fit py-2 px-12 text-center rounded-md'>
							<SignOutButton redirectUrl={signOutRedirecet} />
						</div>
					</div>
				</div>
			</div>
		);
	} else {
		return <></>;
	}
};
export default AdminPanel;
