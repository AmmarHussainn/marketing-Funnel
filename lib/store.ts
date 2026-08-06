import { ResultPayload } from "./scoring";

/**
 * Backend file-based store disabled per requirements:
 * All submissions flow directly to the GHL webhook with no local JSON files created.
 */

export async function saveAssessment(_payload: ResultPayload): Promise<void> {
  // No local JSON files stored
  return;
}

export async function getAssessment(_id: string): Promise<ResultPayload | null> {
  return null;
}

export async function markViewed(_id: string): Promise<void> {
  return;
}
