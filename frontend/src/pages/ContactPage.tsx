/** -------------------------MODULES------------------------- **/
import React, { useRef, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import EmailApi from "../api/EmailApi";
import { useNavigate } from "react-router";
import { Turnstile } from "@marsidev/react-turnstile";
import type { TurnstileInstance } from "@marsidev/react-turnstile";

/** -------------------------COMPONENTS------------------------- **/

/** -------------------------STYLES------------------------- **/

const ContactPage = (): React.JSX.Element => {
	/** -------------------------STATE------------------------- **/
	const [formSubmitted, setFormSubmitted] = useState<Boolean>(false);

	const navigate = useNavigate();

	const turnStileKey =
		import.meta.env.VITE_ENVIRONMENT === "DEV"
			? "1x00000000000000000000AA" //Turnstile test key
			: import.meta.env.VITE_CLOUDFLARE_TURNSTILE_PUBLIC_KEY;

	const turnstileRef = useRef<TurnstileInstance | null>(null);

	const {
		register,
		handleSubmit,
		watch,
		setValue,
		control,
		formState: { errors },
	} = useForm<Email>({
		defaultValues: {
			firstName: "Cameron",
			lastName: "Thomas",
			email: "camthomas47@gmail.com",
			subject: "This is just a simple test subject",
			body: `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi nisi mauris, aliquam vitae risus ut, eleifend dignissim dolor. Donec lacinia tellus vitae elit volutpat luctus. Morbi a ligula pellentesque, ultricies felis sed, tempor sapien. Sed lorem dui, laoreet at facilisis id, porttitor sed lorem. Maecenas nec mollis arcu, ac rutrum tortor. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla luctus ultricies turpis quis lobortis. Aenean feugiat, dui ac porta sollicitudin, lacus nunc consectetur leo, in mattis justo orci vitae est. Cras interdum in nulla scelerisque porta. Duis est eros, sollicitudin eget justo nec, pellentesque posuere lectus. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse maximus urna id urna rhoncus, id pellentesque ex convallis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Pellentesque suscipit dignissim ex, a viverra libero vehicula et.
					Phasellus lacinia gravida risus sed ullamcorper. Cras a turpis dolor. Ut accumsan risus a maximus hendrerit. Sed sed purus blandit, mollis quam ut, lobortis sem. Pellentesque pharetra justo quis convallis eleifend. Integer ut erat quis orci consequat mollis et eu magna. Sed sed justo arcu. Curabitur a facilisis mauris, at congue sapien. Duis eu sem fringilla, lacinia metus ut, tincidunt magna.
					Aenean viverra dictum ex sit amet vehicula. Vestibulum aliquet tortor ante, at malesuada justo porta sit amet. Aliquam erat volutpat. Maecenas varius porttitor lacus, et suscipit elit fermentum ac. Nam lacinia, nunc vel blandit malesuada, urna lectus posuere risus, eu gravida sapien sem id magna. Proin nec lorem ut purus ultrices ullamcorper. Ut in rutrum sapien, ac suscipit orci. Pellentesque euismod cursus vehicula. Nullam imperdiet, risus vitae ullamcorper facilisis, nisl tellus porttitor mauris, et placerat sapien elit vitae purus. Suspendisse orci quam, bibendum sagittis congue nec, placerat non tellus. Donec rutrum arcu in risus pellentesque, quis dignissim sapien vehicula. Quisque semper at magna vel faucibus. Vestibulum vehicula vitae augue non pharetra.
					Vestibulum ornare mi nec metus dapibus placerat. Nulla quis aliquet enim. Praesent quis eros eu orci blandit venenatis. Donec ex lacus, ullamcorper eu dolor eu, gravida rutrum ipsum. Vivamus tempor nulla ante, vel rutrum neque suscipit vitae. Maecenas ut posuere dui. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Aenean ac nisl tristique, facilisis quam ut, semper turpis.`,
			turnstileToken: "",
		},
		mode: "onSubmit",
	});

	/** -------------------------FUNCTIONS------------------------- **/
	const onSubmit: SubmitHandler<Email> = async (data, e) => {
		try {
			e?.preventDefault();
			const token = turnstileRef.current?.getResponse();
			// console.log("turnsile token", token);
			await EmailApi.sendEmail({ ...data });
		} catch (err) {
			console.error(err);
		} finally {
			// Tokens are single-use, so always get a fresh one after a submit attempt
			setValue("turnstileToken", "");
			turnStileKey.current?.reset();
			setFormSubmitted(true);
		}
	};

	/** -------------------------EFFECTS------------------------- **/

	return (
		<div className='px-2 grid grid-cols-2 gap-x-12 h-fit w-full xl:px-100 xl:py-24'>
			<script src='https://challenges.cloudflare.com/turnstile/v0/api.js' async defer></script>
			<div className='col-span-2 [&_p]:font-light'>
				<h1 className='text-2xl'>Get In Touch</h1>
				<p className='pt-4'>Have a question about a piece, an order, or something else? </p>
				<br />
				<p className='pb-4'>
					I'd love to hear from you. Whether it's a simple inquiry or just a note to say hello, feel free to reach out.
				</p>
				<hr />
			</div>
			{!formSubmitted ? (
				<form
					onSubmit={handleSubmit(onSubmit)}
					className='col-span-2 flex flex-col gap-y-4 text-brown justify-center items-start xl:col-span-1 fit py-12'>
					<div className='w-full'>
						<div className='w-full flex justify-between gap-x-4'>
							<div className='flex flex-col w-full gap-y-2 text-xs font-light'>
								<label htmlFor='firstName'>First Name (required)</label>
								{errors.firstName?.type === "required" && <p className='text-red-500'>This field is required</p>}
								<input
									{...register("firstName", { required: true })}
									type='text'
									name='firstName'
									className='border border-brown w-full h-8 py-4 px-1'
									placeholder='Enter first name'
									aria-invalid={errors?.firstName ? "true" : "false"}
								/>
							</div>
							<div className='flex flex-col  w-full gap-y-2 text-xs font-light'>
								<label htmlFor='lastname'>Last Name (required)</label>
								{errors.lastName?.type === "required" && <p className='text-red-500'>This field is required</p>}
								<input
									{...register("lastName", { required: true })}
									type='text'
									name='lastName'
									placeholder='Enter last name'
									className='border border-brown w-full h-8 py-4 px-1'
									aria-invalid={errors?.lastName ? "true" : "false"}
								/>
							</div>
						</div>
					</div>
					<div className='flex flex-col  w-full gap-y-2 text-xs font-light'>
						<label htmlFor='email' className='font-medium'>
							Email Address<span className='text-xs font-light'> (required)</span>
						</label>
						{errors.email?.type === "required" && <p className='text-red-500'>This field is required</p>}
						{errors.email?.type === "pattern" && <p className='text-red-500'>Invalid Email</p>}

						<input
							{...register("email", { required: true, pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/ })}
							type='text'
							name='email'
							placeholder='Enter email'
							className='border border-brown w-full h-8 py-4 px-1'
							aria-invalid={errors?.email ? "true" : "false"}
						/>
					</div>
					<div className='flex flex-col  w-full gap-y-2 text-xs font-light'>
						<label htmlFor='subject' className='font-medium'>
							Subject<span className='text-xs font-light'> (required)</span>
						</label>
						{errors.subject?.type === "required" && <p className='text-red-500'>This field is required</p>}
						<input
							{...register("subject", { required: true })}
							type='text'
							name='subject'
							placeholder='Enter subject'
							className='border border-brown w-full h-8 py-4 px-1'
							aria-invalid={errors?.subject ? "true" : "false"}
						/>
					</div>
					<div className='absolute left-[-9999px] z-[-1]'>
						<label htmlFor='website'>
							Website
							<input type='text' {...register("website", { required: false })} tabindex='-1' autocomplete='off' />
						</label>
					</div>
					<div className='flex flex-col w-full gap-y-2 text-xs font-light'>
						<label htmlFor='message' className='font-medium'>
							Message<span className='text-xs font-light'> (required)</span>
						</label>
						{errors.body?.type === "required" && <p className='text-red-500'>This field is required</p>}

						<textarea
							{...register("body", { required: true })}
							name='body'
							rows={6}
							placeholder='Enter message'
							className='border border-brown w-full py-2 px-1 resize-none '
							aria-invalid={errors?.body ? "true" : "false"}
						/>
					</div>
					<div className='w-full flex justify-center'>
						<Controller
							name='turnstileToken'
							control={control}
							rules={{ required: true }}
							render={({ field }) => (
								<Turnstile
									ref={turnstileRef}
									siteKey={turnStileKey}
									onSuccess={(token) => field.onChange(token)}
									onExpire={() => field.onChange("")}
									onError={() => field.onChange("")}
								/>
							)}></Controller>
					</div>
					<a href='/shop' className='w-full flex justify-center relative h-10 mt-6 xl:justify-startL'>
						<img src='/assets/button_brown.svg' alt='Novo Shop Link' className='w-full h-full' />
						<button
							type='submit'
							className='absolute w-full h-full text-lg text-nowrap left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 text-brown'
							style={{ fontFamily: "cheap-pine-sans, sans-serif", fontStyle: "normal", fontWeight: 400 }}>
							SUBMIT
						</button>
					</a>{" "}
				</form>
			) : (
				<div className="col-span-2 py-12">
					<p>
						I'll be in touch as soon as I can.
						<br /><br />
						Thank you for being here and for supporting my work.
					</p>
				</div>
			)}

			<img src='/products/novo-ceramics-product-photos-32.jpg' alt='Ceramics example' className='hidden xl:visible' />
		</div>
	);
};
export default ContactPage;
