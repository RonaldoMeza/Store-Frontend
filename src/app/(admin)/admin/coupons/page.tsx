import { Button } from "@/shared/ui/button";
import { Ticket } from "lucide-react";

export default function CouponsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Coupons</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Manage discounts and promotional codes.</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700 text-white">
          <Ticket className="mr-2 h-4 w-4" /> Create Coupon
        </Button>
      </div>

      <div className="flex items-center justify-center h-[60vh] rounded-lg border border-dashed border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-900/50">
        <div className="text-center">
          <h3 className="mt-2 text-sm font-semibold text-gray-900 dark:text-white">No active coupons</h3>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Create coupons to boost sales.</p>
        </div>
      </div>
    </div>
  );
}
