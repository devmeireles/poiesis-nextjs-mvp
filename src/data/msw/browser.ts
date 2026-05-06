import { setupWorker } from "msw/browser";
import { handlers } from "@/data/msw/handlers";

export const worker = setupWorker(...handlers);
