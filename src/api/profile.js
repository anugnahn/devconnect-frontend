import API from "./auth";

export const getProfile = () => API.get("/profile");
export const saveProfile = (data) => API.post("/profile", data);
export const getMyApplications = () => API.get("/profile/applications");