import { configureStore } from "@reduxjs/toolkit";

const workspaceReducer = (state = { ready: true }) => state;

export const store = configureStore({
  reducer: {
    workspace: workspaceReducer,
  },
});
