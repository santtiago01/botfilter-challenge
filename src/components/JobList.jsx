import { useEffect, useState } from "react";
import { getJobs, applyToJob } from "../services/api";
import "../css/JobList.css";

export default function JobList({ uuid, candidateId }) {
  const [jobs, setJobs] = useState([]);
  const [repoUrls, setRepoUrls] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(null);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const data = await getJobs();
      setJobs(data);
    } catch (err) {
      setError("No se pudieron cargar las posiciones.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (jobId) => {
    console.log({
      uuid,
      jobId,
      candidateId,
      repoUrl: repoUrls[jobId],
    });
    try {
      setError(null);
      setSuccess(null);

      if (!repoUrls[jobId]) {
        setError("Se debe ingresar la URL del repositorio.");
        return;
      }

      setSubmitting(jobId);

      const body = {
        uuid,
        jobId,
        candidateId,
        repoUrl: repoUrls[jobId],
      };

      await applyToJob(body);
      setSuccess("Postulación enviada con éxito!");
    } catch (err) {
      setError("Error al enviar la postulación.");
    } finally {
      setSubmitting(null);
    }
  };

  if (loading) {
    return (
      <div className="joblist-container">
        <div className="loader"></div>
      </div>
    );
  }

  return (
    <div className="joblist-container">
      <h2 className="title">Posiciones abiertas</h2>

      {error && <div className="alert error">{error}</div>}
      {success && <div className="alert success">{success}</div>}

      <div className="jobs-grid">
        {jobs.map((job) => (
          <div key={job.id} className="job-card">
            <h3>{job.title}</h3>

            <input
              type="text"
              placeholder="https://github.com/tu-usuario/tu-repo"
              value={repoUrls[job.id] || ""}
              onChange={(e) =>
                setRepoUrls({ ...repoUrls, [job.id]: e.target.value })
              }
            />

            <button
              onClick={() => handleSubmit(job.id)}
              disabled={submitting === job.id}
            >
              {submitting === job.id ? "Enviando..." : "Submit"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
