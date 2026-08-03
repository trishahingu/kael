import api from "../api/axios";

export const createSession = async () => {
  const response = await api.post("/chat-history/session");
  return response.data;
};

export const sendMessage = async (sessionId, message) => {
  const response = await api.post("/chat/", {
    session_id: sessionId,
    message,
  });

  return response.data;
};

export const getSessions = async () => {
  const response = await api.get("/chat-history/sessions");
  return response.data;
};

export const getSessionMessages = async (sessionId) => {
  const response = await api.get(`/chat-history/session/${sessionId}`);
  return response.data;
};