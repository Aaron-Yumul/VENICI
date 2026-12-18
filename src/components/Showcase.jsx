import { MOCKS } from "./Mocks.jsx";
import { calculateBodyAge, sampleProfile, verdict } from "../lib/bodyAge.js";

const SAMPLE = calculateBodyAge(sampleProfile());

export const featureLink = (f) => f.to || `/features/${f.id}`;

export function Device({ id }) {
  const M = MOCKS[id];
  if (M) return <M />;
  if (id === "body-age") return <div className="mk bigmk"><h4>Body Age</h4><strong>{SAMPLE.bodyAge}</strong><small>{verdict(SAMPLE.offset)}</small></div>;
  return null;
}
