function countOddNumbers(limitValue) {
  
  const number = Number(limitValue);

  if (!Number.isFinite(number)) return 0;
  if (!Number.isInteger(number)) return 0;
  if (number<1) return 0;
  
  let result = 0;

  for (let i=1; i<=number; i++) {
    if (i%2 !== 0) {
      result++;}
    }

    return result;
  }
   
console.log(countOddNumbers("7"))
console.log(countOddNumbers("10"))
console.log(countOddNumbers("abc"))
console.log(countOddNumbers("2.5"))