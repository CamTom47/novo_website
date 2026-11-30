/** -------------------------MODULES------------------------- **/
import React, { useEffect, useState, useRef } from "react";
import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import { DevTool } from "@hookform/devtools";

/** -------------------------COMPONENTS------------------------- **/
import ShippingForm from "../components/ShippingForm";
import OrderSummary from "../components/OrderSummary";
import BillingForm from "../components/BillingForm";

/** -------------------------STYLES------------------------- **/

/** -------------------------INTERFACES------------------------- **/
declare global {
	interface FormData {
		shippingAddress: {
			firstName: string;
			lastName: string;
			phoneNumber: string;
			email: string;
			street: string;
			city: string;
			state: string;
			zipCode: string;
			unit: string;
			country: string;
		};
		billingAddress: {
			firstName: string;
			lastName: string;
			phoneNumber: string;
			email: string;
			street: string;
			city: string;
			state: string;
			zipCode: string;
			unit: string;
			country: string;
		};
	}
}

const CheckoutPage = (): React.JSX.Element => {
	/** -------------------------STATE------------------------- **/

	const [billingMatchesShipping, setBillingmatchesShipping] = useState<boolean>(false);

	/** -------------------------FUNCTIONS------------------------- **/

	const {
		register,
		handleSubmit,
		setValue,
		formState: { errors },
		control,
		getValues,
	} = useForm<FormData>({
		reValidateMode: "onBlur",
	});

	const onSubmit: SubmitHandler<FormData> = (data: FormData, e) => {
		console.log("formData", data);
		// e?.preventDefault();
		// console.log(errors);
	};

	useEffect(() => {
		register("shippingAddress.street", { required: true });
	}, []);

	/** -------------------------EFFECTS------------------------- **/

	return (
		<div className='grid grid-cols-2 gap-x-12 items-start bg-beige w-full xl:px-80 2xl:px-100 xl:py-12 xl:h-fit'>
			<form onSubmit={handleSubmit(onSubmit)} className='col-span-1 flex flex-col gap-y-12'>
				<ShippingForm register={register} errors={errors} setValue={setValue} getValues={getValues}></ShippingForm>
				<BillingForm
					register={register}
					errors={errors}
					setValue={setValue}
					getValues={getValues}
					billingMatchesShipping={billingMatchesShipping}
					setBillingmatchesShipping={setBillingmatchesShipping}
					></BillingForm>
				<button className='relative h-10 mt-12 place-self-start' type="submit">
					<img src='/assets/button_clay.svg' alt='Novo Shop Link' className='w-full h-full' />
					<p
						className='absolute flex items-center justify-center w-full h-full text-lg top-0 left-0 text-nowrap text-clay '
						style={{ fontFamily: "cheap-pine-sans, sans-serif", fontStyle: "normal", fontWeight: 400 }}>
						Continue
					</p>
				</button>
			</form>
			<OrderSummary></OrderSummary>
			<DevTool control={control} /> {/* set up the dev tool */}
		</div>
	);
};
export default CheckoutPage;
