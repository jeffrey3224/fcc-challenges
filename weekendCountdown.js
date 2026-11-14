function daysUntilWeekend(dateString) {
  const date = new Date(dateString);
  const day = date.getUTCDay();

  const isWeekend = day === 0 || day === 6;
  const daysLeft = (6 - day + 7) % 7;

  let weekendCountdown = "";

  if (!isWeekend) {
    weekendCountdown = `${daysLeft} ${daysLeft > 1 ? "days" : "day"} until the weekend.`;
  } else {
    weekendCountdown = "It's the weekend!";
  }

  console.log(weekendCountdown);
  return weekendCountdown;
}

daysUntilWeekend("2026-11-14");