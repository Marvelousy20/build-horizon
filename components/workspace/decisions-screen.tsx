"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { TextAreaField } from "@/components/ui/fields";
import { ScreenHeader } from "@/components/workspace/project-gate";
import { useScenarioNotes } from "@/components/workspace/project-context";

export function DecisionsScreenBody({ projectId }: { projectId: string }) {
  const notes = useScenarioNotes(projectId);
  const [body, setBody] = useState("");
  const [error, setError] = useState<string | undefined>();

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = body.trim();
    if (!text) {
      setError("Enter a note, or leave the list empty.");
      return;
    }
    if (text.length > 2000) {
      setError("Use 2,000 characters or fewer.");
      return;
    }
    notes.add(text);
    setBody("");
    setError(undefined);
  }

  return (
    <div className="max-w-3xl">
      <section>
        <ScreenHeader title="Decisions" lede="Keep the reasoning next to the scenario you are comparing. Notes stay in this browser with the project and can be removed." />
        <form onSubmit={onSubmit} noValidate>
          <TextAreaField
            id="scenario-note"
            label="Scenario note"
            hint="Stored only on this device. Do not record confidential figures you are unwilling to keep in the browser."
            error={error}
            value={body}
            onChange={(event) => setBody(event.target.value)}
          />
          <div className="mt-3">
            <Button type="submit">Add note</Button>
          </div>
        </form>
        {!notes.ready ? <p className="mt-4 text-[14px]">Loading notes.</p> : null}
        {notes.ready && notes.notes.length === 0 ? <p className="mt-4 text-[15px] leading-6">No scenario notes are stored for this project.</p> : null}
        <ul className="mt-4 border-t border-mist">
          {notes.notes.map((note) => (
            <li key={note.id} className="border-b border-mist py-3">
              <p className="whitespace-pre-wrap text-[15px] leading-6">{note.body}</p>
              <p className="mt-2 text-[12px] text-steel">{new Date(note.createdAt).toLocaleString("en-GB")}</p>
              <button type="button" className="mt-1 min-h-11 text-[14px] underline decoration-mist underline-offset-4" onClick={() => notes.remove(note.id)}>
                Remove note
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
