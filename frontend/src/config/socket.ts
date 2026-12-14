import { io } from "socket.io-client";

// export const socket = io("https://localhost:3000");
// export const socket = io();
export const socket = io("http://localhost:3000", {
  autoConnect: false,
  withCredentials: true,
});
// export const socket = io({
//   autoConnect: false,
// });
