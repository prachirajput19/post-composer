import React from "react";
import { ToastContainer } from "react-toastify";
import { useDrafts } from "./hooks/useDrafts";
import PostComposer from "./components/PostComposer";
import DraftManager from "./components/DraftManager";

export default function App() {
  const { drafts, addDraft, updateDraft, deleteDraft } = useDrafts();

  return (
    <div className="app-shell">
      <header>
        <h1>Post Composer</h1>
        <p className="subtitle">
          Platform-aware content composer with draft management
        </p>
      </header>

      <main>
        <PostComposer onDraftSaved={addDraft} />
        <DraftManager
          drafts={drafts}
          onUpdate={updateDraft}
          onDelete={deleteDraft}
        />
      </main>

      <ToastContainer position="bottom-right" autoClose={3000} />
    </div>
  );
}
