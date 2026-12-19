// S3: unused import (expected Sonar rule S1128)
import { readFileSync } from "node:fs";

export function greet(name) {
  return `Hello, ${name}!`;
}
