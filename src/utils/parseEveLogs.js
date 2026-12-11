
/**
 * Parse Suricata EVE JSONL content.
 *
 * @param {string} fileContent - Raw JSONL file content.
 * @returns {{ events: Array, errors: Array }}
 */
export function parseEveLogs(fileContent) {
    const lines = fileContent.split(/\r?\n/);

    const events = [];
    const errors = [];

    lines.forEach((line, index) => {
        // Ignore empty or whitespace-only lines
        if (!line.trim()) {
            return;
        }

        try {
            const event = JSON.parse(line);

            // Ensure every parsed record is a JSON object,
            // not null, an array, or a primitive value.
            if (
                event === null ||
                typeof event !== "object" ||
                Array.isArray(event)
            ) {
                throw new Error(
                    "Invalid event: Expected a JSON object"
                );
            }

            // events.push({
            //     ...event,
            //     lineNumber: index + 1
            // });

            events.push({
              data: event,
              lineNumber: index + 1
          });

        } catch (error) {
            errors.push({
                lineNumber: index + 1,
                message: error.message,
                rawLine: line
            });
        }
    });

    return {
        events,
        errors
    };
}
