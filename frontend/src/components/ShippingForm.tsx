/** -------------------------MODULES------------------------- **/
import React, { useCallback, useEffect, useState, useRef } from "react";
import Field from "./Field";
import type { UseFormSetValue } from "react-hook-form";

/** -------------------------COMPONENTS------------------------- **/

/** -------------------------STYLES------------------------- **/

/** -------------------------INTERFACES------------------------- **/
interface ShippingFormProps {
	register: any;
	errors: any;
	setValue: UseFormSetValue<FormData>;
}

interface FormData {
	shippingAddress: {
		firstName: string | undefined;
		lastName: string | undefined;
		phoneNumber: string | undefined;
		email: string | undefined;
		street: string | undefined;
		city: string | undefined;
		state: string | undefined;
		zipCode: string | undefined;
		country: string | undefined;
	};
}

const ShippingForm = ({ register, errors, setValue }: ShippingFormProps): React.JSX.Element => {
	/** -------------------------STATE------------------------- **/
	const isMounted = useRef(false);

	/** -------------------------FUNCTIONS------------------------- **/

	const updateInputFields = (newData: any) => {
		setValue("shippingAddress.street", `${newData.streetNumber} ${newData.street}`, {
			shouldDirty: true,
			shouldTouch: true,
		});
		setValue("shippingAddress.city", newData.city, { shouldDirty: true, shouldTouch: true });
		setValue("shippingAddress.state", newData.state, { shouldDirty: true, shouldTouch: true });
		setValue("shippingAddress.country", newData.country, { shouldDirty: true, shouldTouch: true });
		setValue("shippingAddress.zipCode", newData.postalCode, { shouldDirty: true, shouldTouch: true });
	};

	async function setupGooglePlaceField(): Promise<void> {
		// Request needed libraries.
		const { PlaceAutocompleteElement } = await google.maps.importLibrary("places");
		// Create the input HTML element, and append it.
		const placeAutocomplete = new PlaceAutocompleteElement();
		const shippingStreet = document.querySelector<HTMLInputElement>("#shipping-street");
		shippingStreet?.appendChild(placeAutocomplete);

		// Inject HTML UI.
		const selectedPlaceTitle = document.createElement("p");
		selectedPlaceTitle.textContent = "";
		shippingStreet?.appendChild(selectedPlaceTitle);

		const selectedPlaceInfo = document.createElement("pre");
		selectedPlaceInfo.textContent = "";
		shippingStreet?.appendChild(selectedPlaceInfo);

		// Add the gmp-select listener, and display the results.
		placeAutocomplete.addEventListener(
			"gmp-select",
			async ({ placePrediction }: google.maps.places.PlacePredictionSelectEvent) => {
				const place = placePrediction.toPlace();
				await place.fetchFields({
					fields: ["displayName", "formattedAddress", "addressComponents"],
				});
				const address = parseAddress(place.addressComponents);
				updateInputFields(address);
			},
		);

		const parseAddress = (components: any) => {
			const get = (type: any, short: boolean = false) => {
				const c = components.find((c: any) => c.types.includes(type));
				return c ? (short ? c.shortText : c.longText) : "";
			};

			return {
				streetNumber: get("street_number"),
				street: get("route"),
				city: get("locality") || get("sublocality") || get("postal_town"),
				state: get("administrative_area_level_1", true), // "WA"
				stateLong: get("administrative_area_level_1"), // "Washington"
				county: get("administrative_area_level_2"),
				postalCode: get("postal_code"),
				country: get("country", true),
			};
		};
	}

	/** -------------------------EFFECTS------------------------- **/

	useEffect(() => {
		if (!isMounted.current) {
			setupGooglePlaceField();
			isMounted.current = true;
			return;
		}
	}, []);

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
			<div
				id='shipping-street'
				className={`flex flex-col [&_input]:border [&_input]:border-light-gray [&_input]:rounded [&_input]:p-2 [&_input]:bg-white [&_div]:flex [&_div]:flex-col [&_label]:text-sm [&_input]:text-sm col-span-${2}`}>
				<label>Street</label>
			</div>

			{/* CITY */}
			<Field label={"City"} errorMessage={errors.shippingAddress?.city?.message} cols={1}>
				<div>
					<input
						id={"shipping-city"}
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
						id={"shipping-state"}
						{...register("shippingAddress.state", { required: { value: true, message: "This field is required" } })}
						type='text'
						aria-invalid={errors.shippingAddress?.state ? "true" : "false"}
					/>
				</div>
			</Field>

			{/* COUNTRY */}
			<Field label={"Country"} errorMessage={errors.shippingAddress?.country?.message} cols={1}>
				<div>
					<input
						id={"shipping-country"}
						{...register("shippingAddress.country", { required: { value: true, message: "This field is required" } })}
						type='text'
						aria-invalid={errors.shippingAddress?.country ? "true" : "false"}
					/>
				</div>
			</Field>

			{/* ZIP CODE */}
			<Field label={"Zip Code"} errorMessage={errors.shippingAddress?.zipCode?.message} cols={1}>
				<div>
					<input
						id={"shipping-zip"}
						{...register("shippingAddress.zipCode", { required: { value: true, message: "This field is required" } })}
						type='text'
						aria-invalid={errors.shippingAddress?.zipCode ? "true" : "false"}
					/>
				</div>
			</Field>
		</div>
	);
};
export default ShippingForm;
