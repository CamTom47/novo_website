/** -------------------------MODULES------------------------- **/
import React, { useEffect } from "react";

/** -------------------------COMPONENTS------------------------- **/

/** -------------------------STYLES------------------------- **/

/** -------------------------INTERFACES------------------------- **/

interface NotificationToastProps {
	uuid: string;
	message: string;
	clearAlert: (uuid: string) => void;
}

const NotificationToast = ({ uuid, message, clearAlert }: NotificationToastProps): React.JSX.Element => {
	/** -------------------------STATE------------------------- **/

	/** -------------------------FUNCTIONS------------------------- **/

	/** -------------------------EFFECTS------------------------- **/

	useEffect(() => {
		const timer = setTimeout(() => clearAlert(uuid), 5000);
		return () => clearTimeout(timer); // runs on unmount or if deps change
	}, [uuid, clearAlert]);

	return (
		<div className='flex justify-between items-center gap-x-8 bg-brown min-w-80 max-w-120 h-fit p-4 xl:min-w-120 xl:max-w-160'>
			<p className='text-white'>{message}</p>
			<svg
				className='size-8 fill-white'
				xmlns='http://www.w3.org/2000/svg'
				viewBox='0 0 640 640'
				onClick={() => clearAlert(uuid)}>
				<path d='M504.6 148.5C515.9 134.9 514.1 114.7 500.5 103.4C486.9 92.1 466.7 93.9 455.4 107.5L320 270L184.6 107.5C173.3 93.9 153.1 92.1 139.5 103.4C125.9 114.7 124.1 134.9 135.4 148.5L278.3 320L135.4 491.5C124.1 505.1 125.9 525.3 139.5 536.6C153.1 547.9 173.3 546.1 184.6 532.5L320 370L455.4 532.5C466.7 546.1 486.9 547.9 500.5 536.6C514.1 525.3 515.9 505.1 504.6 491.5L361.7 320L504.6 148.5z' />
			</svg>
		</div>
	);
};
export default NotificationToast;
