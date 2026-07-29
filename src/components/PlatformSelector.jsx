import React from "react";
import { PLATFORM_LIMITS } from "../utils/validationStrategies";

const PLATFORM_LABELS = {
  twitter: "Twitter / X",
  linkedin: "LinkedIn",
  instagram: "Instagram",
};

export default function PlatformSelector({ platform, onChange }) {
  return (
    <div className="field-group">
      <label htmlFor="platform-select">Platform</label>
      <select
        id="platform-select"
        value={platform}
        onChange={(e) => onChange(e.target.value)}
      >
        {Object.keys(PLATFORM_LIMITS).map((key) => (
          <option key={key} value={key}>
            {PLATFORM_LABELS[key]} (max {PLATFORM_LIMITS[key]} chars)
          </option>
        ))}
      </select>
    </div>
  );
}
