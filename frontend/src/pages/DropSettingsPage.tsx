/** -------------------------MODULES------------------------- **/
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Drop from "../api/endpoints/drop";

/** -------------------------COMPONENTS------------------------- **/
import Toggle from "../components/Toggle";

/** -------------------------STYLES------------------------- **/

/**------------------------INTERFACES------------------------- **/
interface DropSettingsProps {
	isDropLive: boolean;
}

/**-------------------------META------------------------- **/

/**-------------------------COMPONENT------------------------- **/

const DropsSettingsPage = (): React.JSX.Element => {
	/**-------------------------VARIABLES------------------------- **/

	/**-------------------------STATE------------------------- **/
	const [dropSettings, setDropSettings] = useState<DropSettingsProps>({ isDropLive: false });
	const navigate = useNavigate();

	/**-------------------------INTERFACES------------------------- **/

	/** -------------------------FUNCTIONS------------------------- **/

	const handleIsDropLiveToggle = () => {
		setDropSettings((current) => ({ ...current, isDropLive: !current.isDropLive }));
	};

	const handleSubmit = async () => {
		const dropStatus = await Drop.updateDropStatus({ dropStatus: dropSettings.isDropLive });
	};

	/** -------------------------EFFECTS------------------------- **/

	return (
		<div className='flex flex-col justify-between items-center h-full w-full py-12'>
			<form
				onSubmit={handleSubmit}
				action='submit'
				className='flex flex-col items-center justify-between py-12 w-full px-12 grow'>
				<div className='flex w-full justify-between gap-x-12'>
					<label htmlFor=''>Drop Is Live</label>
					<Toggle
						checked={dropSettings.isDropLive}
						onChange={() => console.log("testing")}
						color={"#ab9b6a"}
						size={24}
						disabled={false}
						onClick={handleIsDropLiveToggle}></Toggle>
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
