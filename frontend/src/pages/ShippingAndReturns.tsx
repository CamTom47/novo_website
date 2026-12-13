/** -------------------------MODULES------------------------- **/
import React from "react";

/** -------------------------COMPONENTS------------------------- **/

/** -------------------------STYLES------------------------- **/

/** -------------------------INTERFACES------------------------- **/

const ShippingAndReturnsPage = (): React.JSX.Element => {
	/** -------------------------STATE------------------------- **/

	/** -------------------------FUNCTIONS------------------------- **/

	/** -------------------------EFFECTS------------------------- **/

	return (
		<div className='flex flex-col gap-y-12 bg-beige px-8 py-12'>
			<div>
				<h1 className='text-3xl'>Shipping & Returns</h1>
				<br />
				<p>
					Each piece is carefully packed by hand and prepared for its journey to you. Because our ceramics are made
					slowly and individually, we take just as much care in getting them safely to their new homes.
				</p>
			</div>

			<div>
				<h2 className='text-2xl'>Shipping</h2>
				<br />
				<p>
					At this time, Novo ships within the United States only. International shipping is not yet available. <br />{" "}
					<br /> Orders are carefully packaged to help ensure your pieces arrive safely. We aim to ship orders within
					3-5 days of purchase. Once your order has shipped, you'll receive a confirmation email with tracking
					information. <br /> <br />A flat-rate shipping fee applies to all orders and is applied at checkout. Delivery
					times vary depending on destination and carrier.
				</p>
			</div>
			<div>
				<h2 className='text-2xl'>Returns & Exchanges</h2>
				<br />
				<p>
					All sales are final. Because each piece is made by hand in small batches, we are unable to accept returns or
					exchanges.
					<br /> <br />
					<p>
						If your order arrives damaged, please email us within 48 hours of delivery. Include your order number and
						clear photos of the item and packaging so we can assess the damage and help make things right.
					</p>
				</p>
			</div>
			<div>
				<h2 className='text-2xl'>A Note on Handmade Work</h2>
				<br />
				<p>
					Each Novo piece is created by hand. Subtle variations in shape, size, color, and surface are inherent to the
					process and part of what makes each piece unique. These are natural characteristics of handmade ceramics.
				</p>
			</div>
			<div>
				<h2 className='text-2xl'>Questions</h2>
                <br />
				<p>
					If you have any questions about shipping, your order, or a particular piece, we'd be happy to hear from you.
				</p>
			</div>
		</div>
	);
};
export default ShippingAndReturnsPage;
