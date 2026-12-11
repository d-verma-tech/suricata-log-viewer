
/**
 * Generate a human-readable summary for a Suricata event.
 *
 * @param {Object} event
 * @returns {string}
 */
export function formatEventSummary(event) {
    if (!event || typeof event !== "object") {
        return "Invalid event";
    }

    switch (event.event_type) {

        case "alert": {
            return event.alert?.signature
                ?? "Security alert detected";
        }

        case "dns": {
            const dns = event.dns;

            if (!dns) {
                return "DNS event recorded";
            }

            const domain = dns.rrname ?? "Unknown domain";
            const recordType = dns.rrtype ? ` (${dns.rrtype})` : "";
            const type = dns.type ?? "DNS event";

            if (type === "query") {
                return `DNS query for ${domain}${recordType}`;
            }

            if (type === "answer") {
                const answers = Array.isArray(dns.answers) ? dns.answers : [];

                const answerText = answers
                    .map(answer => answer?.rdata)
                    .filter(Boolean)
                    .join(", ");

                return answerText
                    ? `DNS response for ${domain}${recordType}: ${answerText}`
                    : `DNS response for ${domain}${recordType}`;
            }

            return `${type}: ${domain}${recordType}`;
        }

        case "http": {
            const http = event.http ?? {};

            const method = http.http_method ?? "HTTP";
            const url = http.url ?? "Unknown URL";
            const status = http.status;

            return status !== undefined && status !== null
                ? `${method} ${url} → HTTP ${status}`
                : `${method} ${url}`;
        }

        case "flow": {
            const flow = event.flow ?? {};

            const state = flow.state ?? "Unknown";
            const bytes = flow.bytes_toserver;

            return bytes !== undefined && bytes !== null
                ? `Connection ${state} — ${bytes} bytes sent`
                : `Connection ${state}`;
        }

        case "fileinfo": {
            const fileinfo = event.fileinfo ?? {};

            const filename = fileinfo.filename ?? "Unknown file";
            const size = fileinfo.size;

            return size !== undefined && size !== null
                ? `File: ${filename} (${size.toLocaleString()} bytes)`
                : `File: ${filename}`;
        }

        case "ssh": {
            const clientVersion =
                event.ssh?.client?.software_version;

            const serverVersion =
                event.ssh?.server?.software_version;

            return clientVersion || serverVersion
                ? `SSH connection: ${clientVersion ?? "Unknown client"} → ${serverVersion ?? "Unknown server"}`
                : "SSH connection detected";
        }

        case "anomaly": {
            const anomaly = event.anomaly ?? {};

            const description = anomaly.event ?? "Unknown anomaly";
            const layer = anomaly.layer;

            return layer
                ? `Anomaly: ${description} (${layer})`
                : `Anomaly: ${description}`;
        }

        default:
            return `Network event: ${event.event_type ?? "Unknown type"}`;
    }
}
