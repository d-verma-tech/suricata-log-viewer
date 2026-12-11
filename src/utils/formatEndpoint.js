
/**
 * Format an IP address and optional port.
 */

export function formatEndpoint(ip, port) {
  if (typeof ip !== "string" || ip.trim() === "") {
    return "Unknown";
  }

  const hasPort = port !== null && port !== undefined;

  // IPv6 addresses should be wrapped in brackets when a port is present.
  if (ip.includes(":") && hasPort) {
    return `[${ip}]:${port}`;
  }

  if (hasPort) {
    return `${ip}:${port}`;
  }

  return ip;
}

