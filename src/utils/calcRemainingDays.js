export const calcRemainingDays = (lastPaidDate) => {
  if (!lastPaidDate) return 0;
  // console.log(lastPaidDate)


  const today = new Date();
  const paidDate = new Date(lastPaidDate);

  const diffTime = today.getTime() - paidDate.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  const remaining = 30 - diffDays;
  // console.log(remaining )
  return remaining > 0 ? remaining : 0;
};
