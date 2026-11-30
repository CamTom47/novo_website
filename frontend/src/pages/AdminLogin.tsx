/** -------------------------MODULES------------------------- **/
import React from "react";
import Field from "../components/Field";

/** -------------------------COMPONENTS------------------------- **/

/** -------------------------STYLES------------------------- **/

/** -------------------------INTERFACES------------------------- **/

const Component = (): React.JSX.Element => {
	/** -------------------------STATE------------------------- **/

	/** -------------------------FUNCTIONS------------------------- **/

	/** -------------------------EFFECTS------------------------- **/

	return (
		<div className='h-full w-full px-8 py-8  '>
			<form action='submit' className='h-full flex flex-col gap-y-12 bg-white border-light-gray border p-12 rounded-md'>
				<div className="flex flex-col gap-y-4">
					<Field label='Username'>
						<input type='text' />
					</Field>
					<Field label='Password'>
						<input type='text' />
					</Field>
				</div>
				<button type='submit' className='rounded-sm p-y-4  bg-light-gray text-white'>
					Login
				</button>
			</form>
		</div>
	);
};
export default Component;
