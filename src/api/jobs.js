import API from "./auth";

export const getAllJobs = () => API.get("/jobs");
export const getJob = (id) => API.get(`/jobs/${id}`);
export const createJob = (data) => API.post("/jobs", data);
export const applyToJob = (id, matchScore) => API.post(`/jobs/${id}/apply`, { matchScore });
export const getMyJobs = () => API.get("/jobs/my");
export const getMatchedJobs = () => API.get("/match/jobs");