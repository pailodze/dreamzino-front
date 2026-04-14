export const formatNumber = (
    value: number,
    format: string = '1.2-2',
    locale: string = 'de-DE'
): string => {
    const [integerDigits, fractionDigits] = format.split('.').map(part => part.split('-').map(Number));
    const minFraction = fractionDigits?.[0] ?? 2;
    const maxFraction = fractionDigits?.[1] ?? 2;

    return new Intl.NumberFormat(locale, {
        minimumIntegerDigits: integerDigits?.[0] ?? 1,
        minimumFractionDigits: minFraction,
        maximumFractionDigits: maxFraction,
        useGrouping: true,
    }).format(value);
};
