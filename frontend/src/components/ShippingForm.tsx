/** -------------------------MODULES------------------------- **/
import React, { useEffect, useRef } from "react";
import type { FocusEvent } from "react";
import Field from "./Field";
import type { UseFormGetValues, UseFormSetValue } from "react-hook-form";
import $ from "jquery";

/** -------------------------COMPONENTS------------------------- **/

/** -------------------------STYLES------------------------- **/

/** -------------------------INTERFACES------------------------- **/
interface ShippingFormProps {
	register: any;
	errors: any;
	setValue: UseFormSetValue<FormData>;
	getValues: UseFormGetValues<FormData>;
}

const ShippingForm = ({ register, errors, setValue, getValues }: ShippingFormProps): React.JSX.Element => {
	/** -------------------------STATE------------------------- **/
	const isMounted = useRef(false);

	/** -------------------------FUNCTIONS------------------------- **/

	/**
	 * Format the data returned from Google's autocomplete field and update the validation registry with the parsed data from the new format.
	 * @param newData - data being passed from google auto complete object.
	 */
	const updateInputFields = (newData: any) => {
		const formattedSteetAddress = `${newData.streetNumber} ${newData.street}`;
		setValue("shippingAddress.street", formattedSteetAddress, {
			shouldDirty: true,
			shouldTouch: true,
		});

		//Strip the default value of the autocomplete field that sets upon selection of duplicate information
		//and only leave the street data.
		const $autoCompleteField = $("#shipping-street").children()[1];
		$autoCompleteField.value = formattedSteetAddress;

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

		/**
		 * Add a blur listener for when I user only updates the street field and does not select a
		 * autocomplete suggestion.
		 */
		placeAutocomplete.addEventListener("blur", (e: FocusEvent<HTMLInputElement>) => () => updateStreetField(e));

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

	// Updates only the shippingAddress.street register value if it has changed.
	const updateStreetField = (e: FocusEvent<HTMLInputElement>) => {
		if (e.target.value !== null) {
			const newStreetInput = e.target.value;
			const oldStreetInput = getValues("shippingAddress.street");

			if (newStreetInput === oldStreetInput) return;
			else
				setValue("shippingAddress.street", newStreetInput, {
					shouldDirty: true,
					shouldTouch: true,
				});
		}
	};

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
								value: /(?:[0-9\-\\(\\)\\/.]\s?){9,15}[0-9]{1}$/,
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

			{/* UNIT  */}
			<Field label={"Unit"} errorMessage={errors.shippingAddress?.unit?.message} cols={1}>
				<div>
					<input
						id={"shipping-unit"}
						{...register("shippingAddress.unit")}
						type='text'
						aria-invalid={errors.shippingAddress?.unit ? "true" : "false"}
					/>
				</div>
			</Field>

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
