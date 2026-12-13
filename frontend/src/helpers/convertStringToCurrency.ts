const converToCurrency = (amount: string) => {
	return amount
		.split("")
		.toSpliced(amount.split("").length - 2, 0, ".")
		.join("");
};

export default converToCurrency;
