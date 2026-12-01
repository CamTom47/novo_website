/** -------------------------MODULES------------------------- **/
import React, { useState, type ChangeEvent } from "react";

/** -------------------------COMPONENTS------------------------- **/
import Field from "../components/Field";

/** -------------------------STYLES------------------------- **/

/** -------------------------INTERFACES------------------------- **/

const Component = (): React.JSX.Element => {
	/** -------------------------STATE------------------------- **/
	const [username, setUsername] = useState<string>("");
	const [password, setPasswrod] = useState<string>("");

	/** -------------------------FUNCTIONS------------------------- **/
	const handleSubmit = (): void => {};

	/** -------------------------EFFECTS------------------------- **/

	return (
		<div className='h-full w-full px-8 py-8  '>
			<form
				action='submit'
				onSubmit={handleSubmit}
				className='h-full flex flex-col justify-between gap-y-12 bg-white border-light-gray border p-12 rounded-md'>
				<div className='flex flex-col gap-y-4'>
					<div className='flex flex-col gap-y-4'>
						<Field label='Username'>
							<input
								type='text'
								name='username'
								value={username}
								onChange={(e: ChangeEvent<HTMLInputElement>) => setUsername(e.target.value)}
							/>
						</Field>
						<Field label='Password'>
							<input
								type='password'
								name='password'
								value={password}
								onChange={(e: ChangeEvent<HTMLInputElement>) => setPasswrod(e.target.value)}
							/>
						</Field>
					</div>
					<div className='flex justify-center w-full'>
						<a href='#' className='text-sm '>
							Forgot Password
						</a>
					</div>
				</div>
				<button type='submit' className='rounded-sm py-2  bg-light-gray text-white'>
					Login
				</button>
			</form>
		</div>
	);
};
export default Component;
