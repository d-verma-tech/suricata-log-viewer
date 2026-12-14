
import { lazy, Suspense, useState, useMemo } from "react";

import { parseEveLogs } from "./utils/parseEveLogs";
import { normalizeTimestamp } from "./utils/formatTimestamp";
import Header from "./components/Header";
import DashboardStats from "./components/DashboardStats";
import EventToolbar from "./components/EventToolbar";
import EventList from "./components/EventList";
import ParseErrors from "./components/ParseErrors";
import Footer from "./components/Footer";

const AnalyticsDashboard = lazy(
  () => import("./components/AnalyticsDashboard")
);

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
  
  async function processFile(file, clearInput = () => {}) {
    if (!file) return;

    setErrorMessage("");

    // Allow only supported file extensions
    const allowedExtensions = [".jsonl"];
    const fileName = file.name.toLowerCase();

    const isValidExtension = allowedExtensions.some((extension) =>
      fileName.endsWith(extension)
    );

    if (!isValidExtension) {
      setErrorMessage("Invalid file format. Please upload a JSONL");
      clearInput();
      return;
    }

    // Prevent unnecessarily large uploads
    const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB

    if (file.size > MAX_FILE_SIZE) {
      setErrorMessage("File is too large. Maximum allowed size is 10 MB.");
      clearInput();
      return;
    }

    handleResetFilters();
    setIsLoading(true);

    try {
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
      clearInput();
    }
  }

  function handleFileUpload(event) {
    const input = event.currentTarget;
    return processFile(input.files?.[0], () => {
      input.value = "";
    });
  }

  function handleFileDrop(file) {
    return processFile(file);
  }

  const handleResetFilters = () => {
    setSelectedType("all");
    setSelectedSeverity("all");
    setSortOrder("newest");
  };

  const eventSummary = useMemo(() => {
    let alertCount = 0;
    let criticalCount = 0;
    const eventTypes = new Set();

    events.forEach(({ data }) => {
      eventTypes.add(data.event_type ?? "unknown");

      if (data.event_type === "alert") {
        alertCount++;
        if (Number(data.alert?.severity) === 1) {
          criticalCount++;
        }
      }
    });

    return {
      alertCount,
      criticalCount,
      eventTypes: [...eventTypes].sort(),
    };
  }, [events]);

  const filteredEvents = useMemo(() => {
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

    return filtered
      .map((item) => ({
        item,
        normalizedTimestamp: normalizeTimestamp(item.data.timestamp),
      }))
      .sort((a, b) => {
        const timeA = a.normalizedTimestamp;
        const timeB = b.normalizedTimestamp;

        // Events without valid timestamps go to the end.
        if (timeA === null && timeB === null) return 0;
        if (timeA === null) return 1;
        if (timeB === null) return -1;

        return sortOrder === "newest"
          ? timeB - timeA
          : timeA - timeB;
      })
      .map(({ item }) => item);
  }, [events, selectedType, selectedSeverity, sortOrder]);


  return (
    <div className="app-container">
      <Header onFileUpload={handleFileUpload} fileName={fileName} isLoading={isLoading} errorMessage={errorMessage} />

      {!fileName ? (
        <main className="landing-main">
          <div className="landing-intro">
            <h2>Network Security Events</h2>
            <p>Monitor, filter and investigate network activity</p>
          </div>
          <EventList
            onFileUpload={handleFileUpload}
            onFileDrop={handleFileDrop}
            onResetFilters={handleResetFilters}
            isLoading={isLoading}
            errorMessage={errorMessage}
            hasUploadedFile={false}
            totalEventCount={events.length}
            events={filteredEvents}
          />
        </main>
      ) : (
        <main className="dashboard-main">
          <div className="dashboard-page-heading">
            <div>
              <h2>Network Security Events</h2>
              <p>Monitor, filter and investigate network activity</p>
            </div>
            <span className="parsed-events-count">
              {events.length} parsed events
            </span>
          </div>

          {events.length > 0 && (
            <section className="dashboard-overview">
              <DashboardStats
                totalEvents={events.length}
                alertCount={eventSummary.alertCount}
                criticalCount={eventSummary.criticalCount}
                invalidLines={errors.length}
              />
              <Suspense
                fallback={<div className="analytics-empty">Loading analytics...</div>}
              >
                <AnalyticsDashboard events={events} />
              </Suspense>
            </section>
          )}

          {events.length > 0 && (
            <EventToolbar
              eventTypes={eventSummary.eventTypes}
              selectedType={selectedType}
              onTypeChange={setSelectedType}
              selectedSeverity={selectedSeverity}
              onSeverityChange={setSelectedSeverity}
              sortOrder={sortOrder}
              onSortChange={setSortOrder}
              onReset={handleResetFilters}
              visibleEventCount={filteredEvents.length}
              totalEventCount={events.length}
            />
          )}

          <EventList
            onFileUpload={handleFileUpload}
            onFileDrop={handleFileDrop}
            onResetFilters={handleResetFilters}
            isLoading={isLoading}
            errorMessage={errorMessage}
            hasUploadedFile={Boolean(fileName)}
            totalEventCount={events.length}
            events={filteredEvents}
          />
          <ParseErrors errors={errors} />
        </main>
      )}
      <Footer />
    </div>
  );
}

export default App;
