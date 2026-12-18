import type { Environment } from "../api/types/environment";
import { environments } from "./environments";

export function isEnvironment(value: unknown): value is Environment {
  return environments.some((environment) => environment === value);
}
