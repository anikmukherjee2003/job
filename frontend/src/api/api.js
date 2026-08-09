import axios from 'axios';

const API_BASE = 'http://localhost:8080';

export const fetchJobs = () => axios.get(`${API_BASE}/job-posts`);

export const searchJobs = (text, jobType) =>
  axios.get(`${API_BASE}/job-posts/search`, {
    params: { text, jobType },
  });

export const createJobPost = (job) => axios.post(`${API_BASE}/create-job-post`, job);

export const deleteJobPost = (id) => axios.delete(`${API_BASE}/job-posts/${id}`);
