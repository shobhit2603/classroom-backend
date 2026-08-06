import arcjet, { shield, detectBot } from "@arcjet/node";

let aj: ReturnType<typeof createArcjet> | undefined;

function createArcjet() {
  if (!process.env.ARCJET_KEY) {
    throw new Error("ARCJET_KEY is not defined in the environment");
  }

  return arcjet({
    key: process.env.ARCJET_KEY,
    rules: [
      shield({ mode: "LIVE" }),
      detectBot({
        mode: "LIVE",
        allow: ["CATEGORY:SEARCH_ENGINE", "CATEGORY:PREVIEW"],
      }),
    ],
  });
}

export default function getArcjet() {
  if (!aj) {
    aj = createArcjet();
  }
  return aj;
}