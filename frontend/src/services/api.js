import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8001",
  timeout: 300000,
});

export const generateCode = async (prompt) => {
  try {
    const res = await API.post("/generate", null, { params: { prompt } });
    return { success: true, data: res.data };
  } catch (err) {
    return {
      success: false,
      error: err.response?.data?.detail || err.message || "Generation failed",
    };
  }
};

export const debugCode = async (input_text) => {
  try {
    const res = await API.post("/debug", null, { params: { input_text } });
    return { success: true, data: res.data };
  } catch (err) {
    return {
      success: false,
      error: err.response?.data?.detail || err.message || "Debug failed",
    };
  }
};

export const reviewCode = async (code) => {
  try {
    const res = await API.post("/review", null, { params: { code } });
    return { success: true, data: res.data };
  } catch (err) {
    return {
      success: false,
      error: err.response?.data?.detail || err.message || "Review failed",
    };
  }
};

