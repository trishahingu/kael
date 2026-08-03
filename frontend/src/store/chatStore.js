import { create } from "zustand";

import {
  createSession,
  sendMessage,
  getSessions,
  getSessionMessages,
} from "../services/chatService";

const useChatStore = create((set, get) => ({
  sessionId: null,
  sessions: [],
  messages: [],
  loading: false,

  // =========================
  // LOAD CHAT SESSIONS
  // =========================
  loadSessions: async () => {
    try {
      const sessions = await getSessions();

      set({
        sessions,
      });
    } catch (error) {
      console.error(
        "Failed to load chat sessions:",
        error
      );
    }
  },

  // =========================
  // CREATE NEW CHAT
  // =========================
  newChat: async () => {
    try {
      const session = await createSession();

      set({
        sessionId: session.id,
        messages: [],
      });

      await get().loadSessions();

    } catch (error) {
      console.error(
        "Failed to create chat:",
        error
      );
    }
  },

  // =========================
  // OPEN EXISTING CHAT
  // =========================
  openSession: async (id) => {
    try {
      const messages =
        await getSessionMessages(id);

      set({
        sessionId: id,

        messages: messages.map((msg) => ({
          sender:
            msg.is_user
              ? "user"
              : "assistant",

          message: msg.message,
        })),
      });

    } catch (error) {
      console.error(
        "Failed to open chat:",
        error
      );
    }
  },

  // =========================
  // SEND MESSAGE
  // =========================
  send: async (text) => {
    let { sessionId } = get();

    if (!text.trim()) {
      return;
    }

    try {
      // =====================================
      // AUTO CREATE SESSION IF NONE EXISTS
      // =====================================
      if (!sessionId) {
        const session =
          await createSession();

        sessionId = session.id;

        set({
          sessionId: session.id,
          messages: [],
        });

        await get().loadSessions();
      }

      // =====================================
      // SHOW USER MESSAGE
      // =====================================
      set((state) => ({
        messages: [
          ...state.messages,
          {
            sender: "user",
            message: text,
          },
        ],

        loading: true,
      }));

      // =====================================
      // SEND TO FASTAPI
      // =====================================
      const response =
        await sendMessage(
          sessionId,
          text
        );

      // =====================================
      // SHOW KAEL RESPONSE
      // =====================================
      set((state) => ({
        messages: [
          ...state.messages,
          {
            sender: "assistant",
            message: response.answer,
          },
        ],
      }));

      // =====================================
      // REFRESH CHAT TITLES
      // =====================================
      await get().loadSessions();

    } catch (error) {
      console.error(
        "Failed to send message:",
        error
      );

      set((state) => ({
        messages: [
          ...state.messages,
          {
            sender: "assistant",
            message:
              "Sorry, something went wrong while sending your message.",
          },
        ],
      }));

    } finally {
      set({
        loading: false,
      });
    }
  },
}));

export default useChatStore;