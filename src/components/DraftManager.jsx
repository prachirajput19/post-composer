import React, { useState } from "react";
import { toast } from "react-toastify";
import { validateContent, getCharLimit } from "../utils/validationStrategies";

export default function DraftManager({ drafts, onUpdate, onDelete }) {
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState("");

  const startEdit = (draft) => {
    setEditingId(draft.id);
    setEditValue(draft.content);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditValue("");
  };

  const saveEdit = (draft) => {
    const validation = validateContent(draft.platform, editValue);
    if (!validation.valid) {
      toast.error(validation.message);
      return;
    }
    onUpdate(draft.id, { content: editValue, savedAt: new Date().toISOString() });
    toast.success("Draft updated.");
    cancelEdit();
  };

  const handleDelete = (id) => {
    onDelete(id);
    toast.success("Draft deleted.");
  };

  if (drafts.length === 0) {
    return (
      <div className="card">
        <h2>Saved Drafts</h2>
        <p className="empty-state">No drafts yet. Save one to see it here.</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>Saved Drafts ({drafts.length})</h2>
      <ul className="draft-list">
        {drafts.map((draft) => (
          <li key={draft.id} className="draft-item">
            <div className="draft-meta">
              <span className="platform-tag">{draft.platform}</span>
              <span className="timestamp">
                {new Date(draft.savedAt).toLocaleString()}
              </span>
            </div>

            {editingId === draft.id ? (
              <>
                <textarea
                  rows={4}
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                />
                <div className="char-count">
                  {editValue.length} / {getCharLimit(draft.platform)} characters
                </div>
                <div className="draft-actions">
                  <button onClick={() => saveEdit(draft)}>Save</button>
                  <button className="secondary" onClick={cancelEdit}>
                    Cancel
                  </button>
                </div>
              </>
            ) : (
              <>
                <p className="draft-content">{draft.content}</p>
                <div className="draft-actions">
                  <button onClick={() => startEdit(draft)}>Edit</button>
                  <button
                    className="danger"
                    onClick={() => handleDelete(draft.id)}
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
