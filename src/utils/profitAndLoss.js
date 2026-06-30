const profitLossCalculator = async (income, expense) => {
  const result = income - expense;
//   const percentage = result === 0 ? 0 : (Math.abs(result) / expense) * 100;
  if (result > 0) {
    return { status: "Profit", amount: result };
  } else if (result < 0) {
    return { status: "Loss", amount: result };
  }
};

module.exports = { profitLossCalculator };
