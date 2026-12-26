/** -------------------------MODULES------------------------- **/
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Drop from "../api/endpoints/drop";
import { useNotification } from "../context/NotificationContext";

/** -------------------------COMPONENTS------------------------- **/
import Toggle from "../components/Toggle";
import { useDrop } from "../context/DropContext";

/** -------------------------STYLES------------------------- **/

/**------------------------INTERFACES------------------------- **/

/**-------------------------META------------------------- **/

/**-------------------------COMPONENT------------------------- **/

const DropsSettingsPage = (): React.JSX.Element => {
	/**-------------------------VARIABLES------------------------- **/

	/**-------------------------STATE------------------------- **/
	const { dropSettings, setDropSettings, getDropSettings } = useDrop();
	const navigate = useNavigate();
	const { addAlert } = useNotification();

	/**-------------------------INTERFACES------------------------- **/

	/** -------------------------FUNCTIONS------------------------- **/

	const handleIsAvailableToggle = () => {
		setDropSettings((currentState: any) => {
			if (currentState !== null) {
				return { ...currentState, isAvailable: !currentState.isAvailable };
			}
		});
	};

	const handleSubmit = async (e: SubmitEvent) => {
		e.preventDefault();
		const { message } = await Drop.updateDropStatus({ isAvailable: dropSettings?.isAvailable });
		addAlert(message ?? "Drop settings updated", "settings");
	};

	/** -------------------------EFFECTS------------------------- **/

	useEffect(() => {
		getDropSettings();
	}, []);

	return (
		<div className='flex flex-col justify-between items-center h-full w-full py-8 px-4'>
			<form
				onSubmit={(e: any) => handleSubmit(e)}
				action='submit'
				className='flex flex-col items-center justify-between py-12 w-full  grow bg-white border-light-gray rounded border'>
				<div className='w-full border-b border-beige'>
					<div className='flex w-full justify-between gap-x-12 pb-2 px-12'>
						<label htmlFor=''>Drop Is Live</label>
						<Toggle
							checked={dropSettings?.isAvailable || false}
							onChange={() => console.log("testing")}
							color={"#ab9b6a"}
							size={24}
							disabled={false}
							onClick={handleIsAvailableToggle}></Toggle>
					</div>
				</div>
				<div className='flex flex-col gap-y-4 items-center'>
					<button className='h-fit min-w-40 w-fit rounded-sm py-2 px-12 border border-light-gray'>Save</button>
					<button
						type='button'
						className='h-fit min-w-40 w-fit rounded-sm py-2 px-12 border border-light-gray'
						onClick={() => navigate(-1)}>
						Go Back
					</button>
				</div>
			</form>
		</div>
	);
};
export default DropsSettingsPage;
