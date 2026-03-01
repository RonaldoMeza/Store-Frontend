export default function MessagesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Messages</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">View customer inquiries and support tickets.</p>
      </div>

      <div className="flex items-center justify-center h-[60vh] rounded-lg border border-dashed border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-900/50">
        <div className="text-center">
          <h3 className="mt-2 text-sm font-semibold text-gray-900 dark:text-white">No new messages</h3>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">You&apos;re all caught up!</p>
        </div>
      </div>
    </div>
  );
}
