import "server-only";

import { headers } from "next/headers";
import { getIdentity } from "../../cursor/identity.js";

export type Viewer = {
  sub: string;
  name: string;
  email: string;
  kind: "person" | "key";
  stage: "production" | "preview";
  simulated: boolean;
};

export async function viewer(): Promise<Viewer | null> {
  let identity;
  try {
    const incoming = await headers();
    identity = await getIdentity({ headers: incoming });
  } catch {
    return null;
  }
  if (!identity?.verified || typeof identity.sub !== "string" || identity.sub.length === 0) {
    return null;
  }
  const kind = identity.kind === "key" ? "key" : "person";
  const rawName = typeof identity.name === "string" ? identity.name.trim() : "";
  const name = (rawName || (kind === "key" ? "Key" : "Teammate")).slice(0, 80);
  const email = kind === "person" && typeof identity.email === "string" ? identity.email : "";
  return {
    sub: identity.sub,
    name,
    email,
    kind,
    stage: identity.stage === "preview" ? "preview" : "production",
    simulated: identity.simulated === true,
  };
}
