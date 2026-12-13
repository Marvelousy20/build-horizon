"use client";

import { useEffect } from "react";

export default function GlobalError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#f5f4ef", color: "#142b3b", fontFamily: "Georgia, serif" }}>
        <main style={{ maxWidth: 720, padding: "48px 20px" }}>
          <h1 style={{ fontSize: 40, fontWeight: 500, letterSpacing: "-0.03em" }}>Buildcashline could not open.</h1>
          <p style={{ fontFamily: "Helvetica, Arial, sans-serif", fontSize: 16, lineHeight: 1.5 }}>
            An unexpected error interrupted this page. You can try again.
          </p>
          <button
            type="button"
            onClick={() => retry()}
            style={{ marginTop: 16, minHeight: 44, background: "#142b3b", color: "#f5f4ef", border: 0, padding: "0 16px" }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
