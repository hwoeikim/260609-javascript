function buildServerUrl(host, portValue, useHttps) {

  const hostname = (host ?? "").trim();

  if (!hostname) {
  return "host가 필요합니다.";
  }

  const portNumber = Number(portValue);

  if (!Number.isFinite(portNumber)) {
    return "숫자여야 합니다.";
  }

  if (!Number.isInteger(portNumber)) {
    return "정수여야 합니다.";
  }

  if (portNumber<1 || portNumber>65535) {
    return "port 범위가 올바르지 않습니다.";
  }

  const protocol = useHttps ? "https" : "http" ;
  return `${protocol}://${hostname}:${portNumber}`;
}

console.log(buildServerUrl("localhost", "3000", false))
console.log(buildServerUrl("   ", "3000", false))
console.log(buildServerUrl("localhost", "abc", true))
console.log(buildServerUrl("api.local", "3000.5", true))