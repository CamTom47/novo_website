/** -------------------------MODULES------------------------- **/
import React, { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Drop from "../api/endpoints/drop";

/** -------------------------COMPONENTS------------------------- **/
import Toggle from "../components/Toggle";
import NovoLoader from "../components/NovoLoader";

/** -------------------------STYLES------------------------- **/

/**------------------------INTERFACES------------------------- **/
interface DropSettingsProps {
	isAvailable: boolean;
}

/**-------------------------META------------------------- **/

/**-------------------------COMPONENT------------------------- **/

const DropsSettingsPage = (): React.JSX.Element => {
	/**-------------------------VARIABLES------------------------- **/

	/**-------------------------STATE------------------------- **/
	const [dropSettings, setDropSettings] = useState<DropSettingsProps | null>(null);
	const [isLoading, setIsLoading] = useState<boolean>(true);
	const navigate = useNavigate();

	/**-------------------------INTERFACES------------------------- **/

	/** -------------------------FUNCTIONS------------------------- **/

	const getDropSettings = useCallback(async () => {
		try {
			const response = await Drop.getDropStatus();
			setDropSettings(response);
			setIsLoading(false);
			return;
		} catch (err) {
			console.error(err);
			return;
		}
	}, []);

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
		console.log(message);
	};

	/** -------------------------EFFECTS------------------------- **/

	useEffect(() => {
		getDropSettings();
	}, []);

	return (
		<div className='flex flex-col justify-between items-center h-full w-full py-12'>
			{isLoading ? (
				<NovoLoader />
			) : (
				<form
					onSubmit={(e: any) => handleSubmit(e)}
					action='submit'
					className='flex flex-col items-center justify-between py-12 w-full px-12 grow'>
					<div className='flex w-full justify-between gap-x-12'>
						<label htmlFor=''>Drop Is Live</label>
						<Toggle
							checked={dropSettings?.isAvailable || false}
							onChange={() => console.log("testing")}
							color={"#ab9b6a"}
							size={24}
							disabled={false}
							onClick={handleIsAvailableToggle}></Toggle>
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
			)}
		</div>
	);
};
export default DropsSettingsPage;
