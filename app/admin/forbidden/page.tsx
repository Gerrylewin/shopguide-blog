export default function AdminForbiddenPage() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center px-4">
      <div className="max-w-md rounded-xl border border-[var(--sg-line)] p-6 text-center">
        <p className="text-lg font-medium text-[var(--sg-fg)]">Not found</p>
        <p className="mt-2 text-sm text-[var(--sg-muted)]">
          If you are an admin, open your admin URL with the{' '}
          <code className="border border-[var(--sg-line)] px-1 font-mono text-xs">token</code> query
          parameter, then bookmark the page after you are in.
        </p>
      </div>
    </div>
  )
}
