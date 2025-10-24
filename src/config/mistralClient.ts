import { Mistral } from "@mistralai/mistralai";
import dotenv from "dotenv";

dotenv.config();

export const mistralClient = new Mistral({
  apiKey: process.env.MISTRAL_API_KEY!,
});

export const model = "mistral-large-latest";

type FineTuneableModelType =
  | "open-mistral-7b"
  | "mistral-small-latest"
  | "codestral-latest"
  | "open-mistral-nemo"
  | "mistral-large-latest"
  | "ministral-8b-latest"
  | "ministral-3b-latest"
  | "pixtral-12b-latest";
