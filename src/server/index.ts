import { createApp } from "./app";
import { createRepository } from "./db";

createApp(createRepository()).listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});