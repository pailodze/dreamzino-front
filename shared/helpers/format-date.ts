import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";

dayjs.extend(utc);

export const formatDate = (
  date: string | number | Date | dayjs.Dayjs,
  format: string = "MMM D, YYYY",
): string => {
  return dayjs.utc(date).format(format);
};
