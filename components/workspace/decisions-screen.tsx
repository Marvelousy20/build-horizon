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
    <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <section>
        <ScreenHeader title="Decisions" lede="Scenario notes stay in this browser and can be removed. Decision approval, reviewer roles and version snapshots are not connected." />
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
        {!notes.ready ? <p className="mt-4 text-[14px]">Checking notes stored in this browser.</p> : null}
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
      <section className="border border-mist bg-paper p-4">
        <h2 className="text-[18px] font-medium">Decision record</h2>
        <p id="decision-unavailable" className="mt-2 text-[14px] leading-6 text-steel">
          A future record would hold the rationale, the source evidence, the reviewer role, the approval and the forecast version it refers to. None of that can be saved here. There is no activity feed and no collaborator list.
        </p>
        <fieldset disabled className="mt-4 grid gap-3" aria-describedby="decision-unavailable">
          <label className="text-[13px]">Reviewer role
            <select className="rule-input" defaultValue=""><option value="">Unavailable</option></select>
          </label>
          <label className="text-[13px]">Rationale
            <textarea className="rule-input" defaultValue="" />
          </label>
          <label className="text-[13px]">Evidence reference
            <input className="rule-input" defaultValue="" />
          </label>
          <button type="button" className="min-h-11 border border-mist px-3 text-left text-[14px] text-steel">Record approval</button>
        </fieldset>
      </section>
    </div>
  );
}
