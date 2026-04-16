import axios from "axios";

const API = "http://localhost:5000/api/profiles";

export const getAllProfiles = () => axios.get(API);
export const createProfile = (profileData) => axios.post(API, profileData);
export const updateProfile = (id, profileData) => axios.put(`${API}/${id}`, profileData);
export const deleteProfile = (id) => axios.delete(`${API}/${id}`);