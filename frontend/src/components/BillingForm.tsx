/** -------------------------MODULES------------------------- **/
import React, { useEffect, useRef } from "react";
import type { FocusEvent } from "react";
import type { UseFormGetValues, UseFormSetValue } from "react-hook-form";
import Field from "./Field";
import $ from "jquery";

/** -------------------------COMPONENTS------------------------- **/

/** -------------------------STYLES------------------------- **/

/** -------------------------INTERFACES------------------------- **/
interface BillingFormProps {
	register: any;
	errors: any;
	setValue: UseFormSetValue<FormData>;
	getValues: UseFormGetValues<FormData>;
	billingMatchesShipping: boolean;
	setBillingmatchesShipping: (state: boolean) => void;
}

const BillingForm = ({
	register,
	errors,
	setValue,
	getValues,
	billingMatchesShipping,
	setBillingmatchesShipping,
}: BillingFormProps): React.JSX.Element => {
	/** -------------------------STATE------------------------- **/
	const isMounted = useRef(false);

	/** -------------------------FUNCTIONS------------------------- **/
	/**
	 * Format the data returned from Google's autocomplete field and update the validation registry with the parsed data from the new format.
	 * @param newData - data being passed from google auto complete object.
	 */
	const updateInputFields = (newData: any) => {
		const formattedSteetAddress = `${newData.streetNumber} ${newData.street}`;
		setValue("billingAddress.street", formattedSteetAddress, {
			shouldDirty: true,
			shouldTouch: true,
		});

		//Strip the default value of the autocomplete field that sets upon selection of duplicate information
		//and only leave the street data.
		const $autoCompleteField = $("#shipping-street").children()[1];
		$autoCompleteField.value = formattedSteetAddress;

		setValue("billingAddress.city", newData.city, { shouldDirty: true, shouldTouch: true });
		setValue("billingAddress.state", newData.state, { shouldDirty: true, shouldTouch: true });
		setValue("billingAddress.country", newData.country, { shouldDirty: true, shouldTouch: true });
		setValue("billingAddress.zipCode", newData.postalCode, { shouldDirty: true, shouldTouch: true });
	};

	async function setupGooglePlaceField(): Promise<void> {
		// Request needed libraries.
		const { PlaceAutocompleteElement } = await google.maps.importLibrary("places");
		// Create the input HTML element, and append it.
		const placeAutocomplete = new PlaceAutocompleteElement();
		const shippingStreet = document.querySelector<HTMLInputElement>("#billing-street");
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

	// Updates only the billingAddress.street register value if it has changed.
	const updateStreetField = (e: FocusEvent<HTMLInputElement>) => {
		if (e.target.value !== null) {
			const newStreetInput = e.target.value;
			const oldStreetInput = getValues("billingAddress.street");

			if (newStreetInput === oldStreetInput) return;
			else
				setValue("billingAddress.street", newStreetInput, {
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
		<div>
			<div className='flex justify-between items-center col-span-2 border-b pb-2'>
				<h2 className='col-span-2 text-md '>Billing Address</h2>
				<div className='flex gap-x-4'>
					<input
						checked={billingMatchesShipping}
						type='checkbox'
						className='accent-light-gray'
						onClick={() => setBillingmatchesShipping(!billingMatchesShipping)}
					/>
					<label htmlFor=''>Same As Shipping Address</label>
				</div>
			</div>

			{!billingMatchesShipping && (
				<div className={"grid grid-cols-2 w-full h-fit rounded gap-x-12 gap-y-8"}>
					{/* STREET  */}
					<div
						id='billing-street'
						className={`flex flex-col [&_input]:border [&_input]:border-light-gray [&_input]:rounded [&_input]:p-2 [&_input]:bg-white [&_div]:flex [&_div]:flex-col [&_label]:text-sm [&_input]:text-sm col-span-${2}`}>
						<label>Street</label>
					</div>

					{/* CITY */}
					<Field label={"City"} errorMessage={errors.billingAddress?.city?.message} cols={1}>
						<div>
							<input
								id='billing-city'
								{...register("billingAddress.city", { required: { value: true, message: "This field is required" } })}
								type='text'
								aria-invalid={errors.billingAddress?.city ? "true" : "false"}
							/>
						</div>
					</Field>

					{/* UNIT */}
					<Field label={"Unit"} errorMessage={errors.billingAddress?.unit?.message} cols={1}>
						<div>
							<input id='billing-unit' {...register("billingAddress.unit")} type='text' />
						</div>
					</Field>

					{/* STATE */}
					<Field label={"State"} errorMessage={errors.billingAddress?.state?.message} cols={1}>
						<div>
							<input
								id='billing-state'
								{...register("billingAddress.state", { required: { value: true, message: "This field is required" } })}
								type='text'
								aria-invalid={errors.billingAddress?.state ? "true" : "false"}
							/>
						</div>
					</Field>

					{/* COUNTRY */}
					<Field label={"Country"} errorMessage={errors.billingAddress?.country?.message} cols={1}>
						<div>
							<input
								id='billing-country'
								{...register("billingAddress.country", {
									required: { value: true, message: "This field is required" },
								})}
								type='text'
								aria-invalid={errors.billingAddress?.country ? "true" : "false"}
							/>
						</div>
					</Field>

					{/* ZIP CODE */}
					<Field label={"Zip Code"} errorMessage={errors.billingAddress?.zipCode?.message} cols={1}>
						<div>
							<input
								id='billing-zip'
								{...register("billingAddress.zipCode", {
									required: { value: true, message: "This field is required" },
								})}
								type='text'
								aria-invalid={errors.billingAddress?.zipCode ? "true" : "false"}
							/>
						</div>
					</Field>
				</div>
			)}
		</div>
	);
};
export default BillingForm;
