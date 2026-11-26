/** -------------------------MODULES------------------------- **/
import React, { useCallback, useEffect } from "react";
import Field from "./Field";

/** -------------------------COMPONENTS------------------------- **/

/** -------------------------STYLES------------------------- **/

/** -------------------------INTERFACES------------------------- **/
interface ShippingFormProps {
	register: any;
	errors: any;
}

const ShippingForm = ({ register, errors }: ShippingFormProps): React.JSX.Element => {
	/** -------------------------STATE------------------------- **/

	/** -------------------------FUNCTIONS------------------------- **/

	/** -------------------------EFFECTS------------------------- **/

	//TODO create a watcher for isSubmitting to run handleSubmit logic

	return (
		<div className={"grid grid-cols-2 w-full h-fit rounded gap-x-12 gap-y-8"}>
			<h2 className='col-span-2 text-md border-b'>Contact Information</h2>

			{/* FIRST NAME */}
			<Field label={"First Name"} errorMessage={errors.shippingAddress?.firstName?.message} cols={1}>
				<div>
					<input
						{...register("shippingAddress.firstName", { required: { value: true, message: "First Name is required" } })}
						type='text'
						aria-invalid={errors.shippingAddress?.firstName ? "true" : "false"}
					/>
				</div>
			</Field>

			{/* LAST NAME */}
			<Field label={"Last Name"} errorMessage={errors.shippingAddress?.lastName?.message} cols={1}>
				<div>
					<input
						{...register("shippingAddress.lastName", {
							required: { value: true, message: "Last Name is required" },
						})}
						type='text'
						aria-invalid={errors.shippingAddress?.lastName ? "true" : "false"}
					/>
				</div>
			</Field>

			{/* PHONE NUMBER */}
			<Field label={"Phone Number"} errorMessage={errors.shippingAddress?.phoneNumber?.message}>
				<div>
					<input
						{...register("shippingAddress.phoneNumber", {
							required: { value: true, message: "Phone number is required" },
							pattern: {
								value: /(?:[0-9\-\\(\\)\\/.]\s?){6,15}[0-9]{1}$/,
								message: "Enter a valid phone number",
							},
						})}
						type='text'
						aria-invalid={errors.shippingAddress?.phoneNumber ? "true" : "false"}
					/>
				</div>
			</Field>

			{/* EMAIL */}
			<Field label={"Email"} errorMessage={errors.shippingAddress?.email?.message}>
				<div>
					<input
						{...register("shippingAddress.email", {
							required: { value: true, message: "Enter enter an email" },
							pattern: {
								value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
								message: "This does not match a valid email address",
							},
						})}
						type='text'
						aria-invalid={errors.shippingAddress?.email ? "true" : "false"}
					/>
				</div>
			</Field>

			{/* SHIPPING ADDRESS */}
			<h2 className='col-span-2 text-md border-b'>Shipping Address</h2>
			{/* STREET  */}
			<Field label={"Street"} errorMessage={errors.shippingAddress?.street?.message}>
				<div>
					<input
						{...register("shippingAddress.street", { required: { value: true, message: "This field is required" } })}
						type='text'
						aria-invalid={errors.shippingAddress?.street ? "true" : "false"}
					/>
				</div>
			</Field>

			{/* CITY */}
			<Field label={"City"} errorMessage={errors.shippingAddress?.city?.message} cols={1}>
				<div>
					<input
						{...register("shippingAddress.city", { required: { value: true, message: "This field is required" } })}
						type='text'
						aria-invalid={errors.shippingAddress?.city ? "true" : "false"}
					/>
				</div>
			</Field>

			{/* STATE */}
			<Field label={"State"} errorMessage={errors.shippingAddress?.state?.message} cols={1}>
				<div>
					<input
						{...register("shippingAddress.state", { required: { value: true, message: "This field is required" } })}
						type='text'
						aria-invalid={errors.shippingAddress?.state ? "true" : "false"}
					/>
				</div>
			</Field>

			{/* ZIP CODE */}
			<Field label={"Zip Code"} errorMessage={errors.shippingAddress?.zipCode?.message} cols={1}>
				<div>
					<input
						{...register("shippingAddress.zipCode", { required: { value: true, message: "This field is required" } })}
						type='text'
						aria-invalid={errors.shippingAddress?.zipCode ? "true" : "false"}
					/>
				</div>
			</Field>

			{/* COUNTRY */}
			<Field label={"Country"} errorMessage={errors.shippingAddress?.country?.message} cols={1}>
				<div>
					<input
						{...register("shippingAddress.country", { required: { value: true, message: "This field is required" } })}
						type='text'
						aria-invalid={errors.shippingAddress?.country ? "true" : "false"}
					/>
				</div>
			</Field>
		</div>
	);
};
export default ShippingForm;
