
/**
 * Normalize a timestamp into milliseconds.
 *
 * Supports:
 * - Unix timestamp in seconds
 * - Unix timestamp in milliseconds
 * - ISO date strings
 *
 * Returns null for invalid timestamps.
 */
export function normalizeTimestamp(timestamp) {
    if (timestamp === null || timestamp === undefined || timestamp === "") {
        return null;
    }

    let value;

    if (typeof timestamp === "number") {
        value = timestamp;
    } else if (typeof timestamp === "string") {
        const numericValue = Number(timestamp);

        if (Number.isFinite(numericValue)) {
            value = numericValue;
        } else {
            value = Date.parse(timestamp);
        }
    } else {
        return null;
    }

    if (!Number.isFinite(value)) {
        return null;
    }

    // Values below 1 trillion are treated as seconds.
    const milliseconds = Math.abs(value) < 1e12
        ? value * 1000
        : value;

    // Reject invalid JavaScript dates.
    if (!Number.isFinite(new Date(milliseconds).getTime())) {
        return null;
    }

    return milliseconds;
}

/**
 * Format normalized milliseconds into a readable UTC date.
 */
export function formatTimestamp(timestamp) {
    const normalized = normalizeTimestamp(timestamp);

    if (normalized === null) {
        return "Unknown timestamp";
    }

    return new Intl.DateTimeFormat("en-IN", {
        dateStyle: "medium",
        timeStyle: "medium",
        timeZone: "UTC"
    }).format(normalized) + " UTC";
}
