// src/api.ts
import axios from "axios";
import axiosRetry from "axios-retry";

const api = axios.create({
  baseURL: "https://ai-chat-test-server-latest.onrender.com",
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

// 🔁 Configure retries
axiosRetry(api, {
  retries: 3,
  retryDelay: (retryCount) => {
    console.log(`Retry attempt #${retryCount}`);
    return retryCount * 1000;
  },
  retryCondition: (error) => {
    return (
      axiosRetry.isNetworkOrIdempotentRequestError(error) ||
      error.response?.status >= 500
    );
  },
});

// ✅ API helpers
export async function checkHealth(): Promise<"online" | "offline"> {
  try {
    const res = await api.get("/health");
    return res.status === 200 ? "online" : "offline";
  } catch {
    try {
      await api.head("/");
      return "online";
    } catch {
      return "offline";
    }
  }
}

export async function submitSurvey<T = any>(data: T) {
  const res = await api.post("/predict", data);
  return res.data;
}

export default api;
