import React, { useState, useMemo } from "react";
import { toast } from "react-toastify";
import { useForm } from "../hooks/useForm";
import { validateContent, getCharLimit } from "../utils/validationStrategies";
import { saveDraftMock, retry } from "../utils/mockApi";
import PlatformSelector from "./PlatformSelector";

export default function PostComposer({ onDraftSaved }) {
  const { value: content, handleChange, reset } = useForm("");
  const [platform, setPlatform] = useState("twitter");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const limit = getCharLimit(platform);
  const charCount = content.length;
  const remaining = limit - charCount;

  const validation = useMemo(
    () => validateContent(platform, content),
    [platform, content]
  );

  const handleSave = async () => {
    setError("");

    if (!validation.valid) {
      setError(validation.message);
      toast.error(validation.message);
      return;
    }

    setLoading(true);
    try {
      const result = await retry(
        () => saveDraftMock({ content, platform }),
        3,
        600
      );
      onDraftSaved(result.draft);
      toast.success("Draft saved successfully!");
      reset();
    } catch (err) {
      const message = err?.message || "Failed to save draft.";
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>Compose Post</h2>

      <PlatformSelector platform={platform} onChange={setPlatform} />

      <div className="field-group">
        <label htmlFor="content">Content</label>
        <textarea
          id="content"
          rows={6}
          value={content}
          onChange={handleChange}
          placeholder="Write your post..."
        />
        <div className={`char-count ${remaining < 0 ? "over-limit" : ""}`}>
          {charCount} / {limit} characters
          {remaining < 0 && ` (${Math.abs(remaining)} over limit)`}
        </div>
      </div>

      {error && <div className="error-banner">{error}</div>}

      <button onClick={handleSave} disabled={loading}>
        {loading ? "Saving..." : "Save Draft"}
      </button>
    </div>
  );
}
