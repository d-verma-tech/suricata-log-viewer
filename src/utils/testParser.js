
import { parseEveLogs } from "./parseEveLogs.js";

const sampleData = `
{"event_type":"alert","src_ip":"10.0.0.1"}
{"event_type":"dns","src_ip":"10.0.0.2"}

{"event_type":
{"event_type":"http","src_ip":"10.0.0.3"}
null
[1,2,3]
`;

const result = parseEveLogs(sampleData);
console.log("Valid Events:", result);
console.log("Valid Events:", result.events);
console.log("Parsing Errors:", result.errors);

console.log("Total Events:", result.events.length);
console.log("Total Errors:", result.errors.length);
