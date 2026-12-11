
import { useState, useMemo } from "react";

import { parseEveLogs } from "./utils/parseEveLogs";
import { normalizeTimestamp } from "./utils/formatTimestamp";
import Header from "./components/Header";
import DashboardStats from "./components/DashboardStats";
import EventToolbar from "./components/EventToolbar";
import EventList from "./components/EventList";
import ParseErrors from "./components/ParseErrors";
import Footer from "./components/Footer";
import AnalyticsDashboard from "./components/AnalyticsDashboard";

import "./App.css";

function App() {
  const [events, setEvents] = useState([]);
  const [errors, setErrors] = useState([]);
  const [fileName, setFileName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [sortOrder, setSortOrder] = useState("newest");
  const [selectedSeverity, setSelectedSeverity] = useState("all");
  
  async function handleFileUpload(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    setIsLoading(true);
    setErrorMessage("");
    setEvents([]);
    setErrors([]);

    // Allow only supported file extensions
    const allowedExtensions = [".jsonl", ".json", ".txt"];
    const fileName = file.name.toLowerCase();

    const isValidExtension = allowedExtensions.some((extension) =>
      fileName.endsWith(extension)
    );

    if (!isValidExtension) {
      setErrorMessage("Invalid file format. Please upload a JSONL, JSON, or TXT file.");
      setIsLoading(false);
      event.target.value = "";
      return;
    }

    // Prevent unnecessarily large uploads
    const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB

    if (file.size > MAX_FILE_SIZE) {
      setErrorMessage("File is too large. Maximum allowed size is 10 MB.");
      setIsLoading(false);
      event.target.value = "";
      return;
    }

    try {
      setIsLoading(true);
      const fileContent = await file.text();
      const result = parseEveLogs(fileContent);

      setEvents(result.events);
      setErrors(result.errors);
      setFileName(file.name);
    } catch (error) {
      setErrorMessage("Unable to read the selected file.");
      console.error(error);
    } finally {
      setIsLoading(false);
      event.target.value = "";
    }
  }

  const alertCount = events.filter(
    (item) => item.data.event_type === "alert"
  ).length;


  const eventTypes = useMemo(
    () =>
      [...new Set(
        events.map(({ data }) => data.event_type ?? "unknown")
      )].sort(),
    [events]
  );

  const handleResetFilters = () => {
    setSelectedType("all");
    setSelectedSeverity("all");
    setSortOrder("newest");
  };

  const criticalCount = events.filter(
    (item) =>
      item.data.event_type === "alert" &&
      Number(item.data.alert?.severity) === 1
  ).length;

  const filteredEvents = useMemo(() => {

    console.log("Filtering and sorting events...");

    const filtered = events.filter((item) => {
      const log = item.data;
      const type = item.data.event_type ?? "unknown";

      if (selectedType !== "all" && type !== selectedType) {
        return false;
      }

      // Apply severity filter only to alert events
      if (selectedSeverity !== "all") {
        if (log.event_type !== "alert") {
          return false;
        }

        const severity = log.alert?.severity;

        if (selectedSeverity === "unknown") {
          return severity === null || severity === undefined || severity === "";
        }

        if (selectedSeverity === "other") {
          return severity !== null && severity !== undefined && severity !== "" && !["1", "2", "3", "4"].includes(String(severity));
        }

        if (String(severity) !== selectedSeverity) {
          return false;
        }
      }

      return true;
      
    });

    return [...filtered].sort((a, b) => {
      const timeA = normalizeTimestamp(a.data.timestamp);
      const timeB = normalizeTimestamp(b.data.timestamp);

      // Events without valid timestamps go to the end.
      if (timeA === null && timeB === null) return 0;
      if (timeA === null) return 1;
      if (timeB === null) return -1;

      return sortOrder === "newest"
        ? timeB - timeA
        : timeA - timeB;
    });
  }, [events, selectedType, selectedSeverity, sortOrder]);


  return (
    <div className="app-container">
      <Header onFileUpload={handleFileUpload} fileName={fileName} isLoading={isLoading} errorMessage={errorMessage} />
      
      {events.length > 0 && (
        <>
          <DashboardStats events={events} errors={errors} />
          <AnalyticsDashboard events={events} />
          <EventToolbar
            eventTypes={eventTypes}
            selectedType={selectedType}
            onTypeChange={setSelectedType}
            selectedSeverity={selectedSeverity}
            onSeverityChange={setSelectedSeverity}
            sortOrder={sortOrder}
            onSortChange={setSortOrder}
            onReset={handleResetFilters}
          />
        </>
      )}
      
      <EventList events={filteredEvents} />
      <ParseErrors errors={errors} />
      <br/>
      <Footer />
    </div>
  );
}

export default App;
