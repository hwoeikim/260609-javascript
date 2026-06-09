function sumBetween(startValue, endValue) {

  const start = Number(startValue)
  const end = Number(endValue)

  if (
    !Number.isFinite(start) || !Number.isFinite(end) ||
    !Number.isInteger(start) || !Number.isInteger(end) 
  ) return 0;

  if (start > end
  ) return 0;

  let result = 0;

  for (let i=Number(startValue); i<=Number(endValue); i++) {
    result += i;
  } // 메모 result = result + i;

  return result;
}

console.log(sumBetween("1", "5"))
console.log(sumBetween("3", "3"))
console.log(sumBetween("5", "1"))
console.log(sumBetween("1.5", "3"))