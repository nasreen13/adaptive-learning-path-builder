import axios from "axios";

const API_BASE_URL =
  "http://127.0.0.1:8000";

export const fetchComponents =
  async () => {

    const response = await axios.get(
      `${API_BASE_URL}/api/components`
    );

    return response.data;
};

export const saveLearningPath =
  async (payload: any) => {

    const response = await axios.post(
      `${API_BASE_URL}/api/learning-paths`,
      payload
    );

    return response.data;
};

export const loadLearningPath =
  async () => {

    const response = await axios.get(
      `${API_BASE_URL}/api/learning-paths/current`
    );

    return response.data;
};