export const getDateFromBasedOnDay = (day: number) => {
  const dateFrom = new Date();
  dateFrom.setDate(dateFrom.getDate() - Number(day));

  return String(dateFrom.toISOString());
};
