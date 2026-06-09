function normalizeName(value) {
  
  const name = String(value || "").trim();

  return name || "이름없음"
}

console.log(normalizeName(" 김하나 "));
console.log(normalizeName("     "));
console.log(normalizeName(null));
console.log(normalizeName(undefined));