export const formatCurrency = (
    value: number,
    currency: string = 'USD',
    locale: string = 'en-US',
    digits: string = '1.2-2'
) => {
  const minimumFractionDigits = parseInt(digits.split('.')[1][0])
  const maximumFractionDigits = parseInt(digits.split('.')[1][2])

  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: currency,
    minimumFractionDigits,
    maximumFractionDigits
  }).format(value);
};
