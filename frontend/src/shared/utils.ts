export const unixSecondsToDate = (value: unknown) => {
  if (typeof value === "number" || (typeof value === "string" && value !== "")) {
    const date = new Date(Number(value) * 1000);

    return Number.isNaN(date.getTime()) ? undefined : date;
  }

  return undefined;
};
