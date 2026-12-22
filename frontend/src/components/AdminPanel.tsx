/** -------------------------MODULES------------------------- **/
import React from "react";
import { SignOutButton } from "@clerk/react";
import { useAuth } from "@clerk/react";
const signOutRedirecet = import.meta.env.VITE_CLERK_SIGN_OUT_FORCE_REDIRECT_URL;

/** -------------------------COMPONENTS------------------------- **/

/** -------------------------STYLES------------------------- **/

/** -------------------------INTERFACES------------------------- **/
interface AdminPanelProps {
	isAdminSubdomain: boolean;
}

const AdminPanel = ({ isAdminSubdomain }: AdminPanelProps): React.JSX.Element => {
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
							<p>Drops</p>
							<p>Pages</p>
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
