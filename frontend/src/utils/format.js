export const formatCurrency = (value) => {
  if (Number.isNaN(Number(value))) {
    return "Rs.0.00";
  }

  const formatted = Number(value).toLocaleString("en-LK", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return `Rs.${formatted}`;
};
