// Runs the on-device model off the main thread so the app stays smooth while it thinks.
import { WebWorkerMLCEngineHandler } from "./web-llm.js";
const handler = new WebWorkerMLCEngineHandler();
self.onmessage = message => handler.onmessage(message);
