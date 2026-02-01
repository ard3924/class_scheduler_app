export const generateBatches = (year, month) => {
  const batches = [];
  let currentDate = new Date(year, month, 1);
  let batchCount = 0;

  while (batchCount < 3) {
    const batchDays = [];

    while (batchDays.length < 7) {
      // Skip Sundays
      if (currentDate.getDay() !== 0) {
        batchDays.push({
          date: new Date(currentDate),
          dayNumber: batchDays.length + 1,
          topic: `Topic ${batchDays.length + 1}`,
          batchNumber: batchCount + 1,
        });
      }
      currentDate.setDate(currentDate.getDate() + 1);
    }

    batches.push(batchDays);

    // Add 2 days gap between batches
    currentDate.setDate(currentDate.getDate() + 2);
    batchCount++;
  }

  return batches;
};
