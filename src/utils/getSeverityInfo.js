
export function getSeverityInfo(severity) {
  const severityMap = {
    1: {
      label: "Critical",
      className: "severity-critical",
    },
    2: {
      label: "High",
      className: "severity-high",
    },
    3: {
      label: "Medium",
      className: "severity-medium",
    },
    4: {
      label: "Low",
      className: "severity-low",
    },
  };

  if (
    severity === null ||
    severity === undefined ||
    severity === ""
  ) {
    return {
      label: "Unknown Severity",
      className: "severity-unknown",
    };
  }

   const numericSeverity = Number(severity);

  if (severityMap[numericSeverity]) {
    return severityMap[numericSeverity];
  }

  return (
    severityMap[severity] ?? {
      label: `Severity ${severity}`,
      className: "severity-unknown",
    }
  );
}
