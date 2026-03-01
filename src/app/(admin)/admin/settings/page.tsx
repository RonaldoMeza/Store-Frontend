import { Button } from "@/shared/ui/button";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Settings</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">Manage your store preferences.</p>
      </div>

      <div className="grid gap-6">
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:bg-zinc-900 dark:border-zinc-800">
          <h2 className="text-lg font-medium text-gray-900 dark:text-white">General Settings</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Configure store details and currency.</p>
          <div className="mt-4">
             <Button variant="outline" className="dark:bg-zinc-800 dark:border-zinc-700 dark:text-white">Edit Profile</Button>
          </div>
        </div>
        
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:bg-zinc-900 dark:border-zinc-800">
          <h2 className="text-lg font-medium text-gray-900 dark:text-white">Notifications</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Manage email and push notifications.</p>
           <div className="mt-4">
             <Button variant="outline" className="dark:bg-zinc-800 dark:border-zinc-700 dark:text-white">Configure</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
