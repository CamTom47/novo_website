/** -------------------------MODULES------------------------- **/
import React, { useState, useCallback, useEffect } from "react";
import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import Field from "./Field";

/** -------------------------COMPONENTS------------------------- **/

/** -------------------------STYLES------------------------- **/

/** -------------------------INTERFACES------------------------- **/
interface BillingFormProps {
	register: any;
	errors: any;
}

const BillingForm = ({ register, errors }: BillingFormProps): React.JSX.Element => {
	/** -------------------------STATE------------------------- **/
	const [isSameAsShipping, setIsSameAsShipping] = useState<boolean>(false);

	/** -------------------------FUNCTIONS------------------------- **/

	/** -------------------------EFFECTS------------------------- **/

	/** -------------------------EFFECTS------------------------- **/

	return (
		<div>
			<div className='flex justify-between items-center col-span-2 border-b pb-2'>
				<h2 className='col-span-2 text-md '>Billing Address</h2>
				<div className='flex gap-x-4'>
					<input
						checked={isSameAsShipping}
						type='checkbox'
						className='accent-light-gray'
						onClick={() => setIsSameAsShipping((oldState) => !oldState)}
					/>
					<label htmlFor=''>Same As Shipping Address</label>
				</div>
			</div>

			{!isSameAsShipping && (
				<div className={"grid grid-cols-2 w-full h-fit rounded gap-x-12 gap-y-8"}>
					{/* STREET  */}
					<Field label={"Street"} errorMessage={errors.billingAddress?.street?.message}>
						<div>
							<input
								{...register("billingAddress.street", { required: { value: true, message: "This field is required" } })}
								type='text'
								aria-invalid={errors.billingAddress?.street ? "true" : "false"}
							/>
						</div>
					</Field>

					{/* CITY */}
					<Field label={"City"} errorMessage={errors.billingAddress?.city?.message} cols={1}>
						<div>
							<input
								{...register("billingAddress.city", { required: { value: true, message: "This field is required" } })}
								type='text'
								aria-invalid={errors.billingAddress?.city ? "true" : "false"}
							/>
						</div>
					</Field>

					{/* STATE */}
					<Field label={"State"} errorMessage={errors.billingAddress?.state?.message} cols={1}>
						<div>
							<input
								{...register("billingAddress.state", { required: { value: true, message: "This field is required" } })}
								type='text'
								aria-invalid={errors.billingAddress?.state ? "true" : "false"}
							/>
						</div>
					</Field>

					{/* ZIP CODE */}
					<Field label={"Zip Code"} errorMessage={errors.billingAddress?.zipCode?.message} cols={1}>
						<div>
							<input
								{...register("billingAddress.zipCode", {
									required: { value: true, message: "This field is required" },
								})}
								type='text'
								aria-invalid={errors.billingAddress?.zipCode ? "true" : "false"}
							/>
						</div>
					</Field>

					{/* COUNTRY */}
					<Field label={"Country"} errorMessage={errors.billingAddress?.country?.message} cols={1}>
						<div>
							<input
								{...register("billingAddress.country", {
									required: { value: true, message: "This field is required" },
								})}
								type='text'
								aria-invalid={errors.billingAddress?.country ? "true" : "false"}
							/>
						</div>
					</Field>
				</div>
			)}
		</div>
	);
};
export default BillingForm;
