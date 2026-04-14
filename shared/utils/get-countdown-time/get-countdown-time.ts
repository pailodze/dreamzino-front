export const getCountdownTime = (date: string) => {
  const now = new Date().getTime();
  const distance = new Date(date).getTime() - now;
  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
  );
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);
  if (days > 0) {
    return (
      days.toString().padStart(2, "0") +
      "d:" +
      hours.toString().padStart(2, "0") +
      "h"
    );
  }
  return (
    hours.toString().padStart(2, "0") +
    "h:" +
    minutes.toString().padStart(2, "0") +
    "m:" +
    seconds.toString().padStart(2, "0") +
    "s"
  );
};
