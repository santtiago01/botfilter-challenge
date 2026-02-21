const BASE_URL = "https://botfilter-h5ddh6dye8exb7ha.centralus-01.azurewebsites.net";

export const getJobs = async () => {
  const response = await fetch(`${BASE_URL}/api/jobs/get-list`);
  if (!response.ok) throw new Error("Error al obtener trabajos");
  return response.json();
};

export const applyToJob = async (body) => {
  const response = await fetch(`${BASE_URL}/api/candidate/apply-to-job`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!response.ok) throw new Error("Error al postularse para el trabajo");
  return response.json();
};
