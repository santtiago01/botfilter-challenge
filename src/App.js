import JobList from "./components/JobList";

function App() {
  const uuid = "b3f95ba5-c183-48b5-ab53-40896c9b124d";
  const candidateId = "74247679005";

  return (
    <div style={{ padding: "40px" }}>
      <JobList uuid={uuid} candidateId={candidateId} />
    </div>
  );
}

export default App;
