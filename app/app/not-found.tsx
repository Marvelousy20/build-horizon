import Link from "next/link";

export default function WorkspaceNotFound() {
  return (
    <div>
      <h1 className="text-[32px] font-medium leading-none">That workspace page is not here.</h1>
      <p className="mt-3 text-[15px] leading-6">The address does not match a project screen or the billing page.</p>
      <Link href="/app" className="mt-4 inline-flex min-h-11 items-center underline decoration-mist underline-offset-4">Back to projects</Link>
    </div>
  );
}
