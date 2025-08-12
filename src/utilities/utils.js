export const getAmountsWithCommas = (number) => {
  const amount = Number(number);
	if (!amount) return '৳ 0.00';
  const formattedAmount = amount.toLocaleString('en-IN', {
    maximumFractionDigits: 2,
    style: 'currency',
    currency: 'BDT',
    currencyDisplay: 'symbol',
  });

  // Manually replace the currency code with the symbol
  return formattedAmount.replace('BDT', '৳');
};



export const getPercentageToDecimal = (value, percentage) => {
	if (!value && !percentage) return;

	let _percentage = parseFloat(percentage);
	let _value = parseFloat(value);
	const decimalValue = parseFloat(((_value * _percentage) / 100).toFixed(2));
	return decimalValue;
};
