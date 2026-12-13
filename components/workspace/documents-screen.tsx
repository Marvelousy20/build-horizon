"use client";

import { useState } from "react";
import { ScreenHeader } from "@/components/workspace/project-gate";
import { DOCUMENT_CATEGORIES, categoryLabel, formatFileSize, validateLocalFile, type DocumentCategory, type LocalFileSelection } from "@/lib/documents/selection";

export function DocumentsScreenBody() {
  const [category, setCategory] = useState<DocumentCategory>("approved_budget");
  const [files, setFiles] = useState<LocalFileSelection[]>([]);
  const [messages, setMessages] = useState<string[]>([]);
  const [dragging, setDragging] = useState(false);

  function addFiles(list: FileList | null) {
    if (!list || list.length === 0) return;
    const nextMessages: string[] = [];
    const nextFiles = [...files];
    Array.from(list).forEach((file) => {
      const validation = validateLocalFile(file);
      if (!validation.ok) {
        nextMessages.push(validation.message);
        return;
      }
      const duplicate = nextFiles.some((item) => item.name === file.name && item.size === file.size && item.category === category);
      if (duplicate) {
        nextMessages.push(`${file.name} is already in this list for ${categoryLabel(category)}.`);
        return;
      }
      nextFiles.push({ id: crypto.randomUUID(), category, name: file.name, size: file.size, type: file.type });
    });
    setFiles(nextFiles);
    setMessages(nextMessages);
  }

  return (
    <div>
      <ScreenHeader
        title="Documents"
        lede="Choose a category and select files to see them listed. Nothing is uploaded, read or extracted. Do not use confidential records in this preview."
      />
      <div className="grid gap-4 lg:grid-cols-[16rem_minmax(0,1fr)]">
        <label className="block">
          <span className="text-[13px] font-medium">Category for the next selection</span>
          <select className="rule-input" value={category} onChange={(event) => setCategory(event.target.value as DocumentCategory)}>
            {DOCUMENT_CATEGORIES.map((item) => (
              <option key={item.id} value={item.id}>{item.label}</option>
            ))}
          </select>
        </label>
        <div
          className={`border border-dashed px-4 py-5 ${dragging ? "border-ember bg-paper" : "border-petrol"}`}
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(event) => {
            event.preventDefault();
            setDragging(false);
            addFiles(event.dataTransfer.files);
          }}
        >
          <input id="local-files" className="sr-only" type="file" multiple accept=".pdf,.csv,.xls,.xlsx,.png,.jpg,.jpeg,application/pdf,text/csv,image/png,image/jpeg" onChange={(event) => { addFiles(event.target.files); event.target.value = ""; }} />
          <label htmlFor="local-files" className="inline-flex min-h-11 cursor-pointer items-center border border-petrol px-4 text-[15px]">Choose files</label>
          <p className="mt-3 text-[14px] leading-6 text-steel">Or drop them here. PDF, CSV, Excel, PNG and JPEG, up to 20 MB each. The file contents are not kept.</p>
        </div>
      </div>
      <div role="status" className="mt-3">
        {messages.map((message) => (
          <p key={message} className="text-[14px] leading-6 text-risk">{message}</p>
        ))}
      </div>
      {files.length === 0 ? (
        <p className="mt-6 max-w-xl border-t border-mist pt-4 text-[15px] leading-6">No files are selected. Choose a category, then choose files. The list lasts only while this page stays open.</p>
      ) : (
        <div className="table-scroll mt-6">
          <table>
            <caption className="px-3 py-2 text-left text-[13px] text-steel">Files selected in this tab. Scroll horizontally if a column is out of view. Status is local selection, not an upload.</caption>
            <thead>
              <tr>
                <th scope="col">Category</th>
                <th scope="col">File</th>
                <th scope="col">Size</th>
                <th scope="col">Status</th>
                <th scope="col">Action</th>
              </tr>
            </thead>
            <tbody>
              {files.map((file) => (
                <tr key={file.id}>
                  <td>
                    <label className="sr-only" htmlFor={`category-${file.id}`}>Category for {file.name}</label>
                    <select id={`category-${file.id}`} className="rule-input" value={file.category} onChange={(event) => setFiles((current) => current.map((item) => item.id === file.id ? { ...item, category: event.target.value as DocumentCategory } : item))}>
                      {DOCUMENT_CATEGORIES.map((item) => (
                        <option key={item.id} value={item.id}>{item.label}</option>
                      ))}
                    </select>
                  </td>
                  <td>{file.name}</td>
                  <td className="nums">{formatFileSize(file.size)}</td>
                  <td>Selected locally — not uploaded</td>
                  <td>
                    <button type="button" className="min-h-11 underline decoration-mist underline-offset-4" onClick={() => setFiles((current) => current.filter((item) => item.id !== file.id))}>
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
