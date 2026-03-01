import { ShoppingCart, Users, Package, DollarSign, MoreHorizontal, Filter, ArrowUpRight, ArrowDownRight, Search } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { Badge } from "@/shared/ui/badge";

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {/* Total Sales */}
        <Card className="border-none shadow-sm dark:bg-zinc-900">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Sales</span>
              <div className="rounded-full bg-gray-100 p-2 text-gray-600 dark:bg-zinc-800 dark:text-gray-300">
                <ShoppingCart className="h-4 w-4" />
              </div>
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-gray-900 dark:text-white">8680</span>
              <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100 dark:bg-yellow-900/30 dark:text-yellow-400">
                <ArrowUpRight className="mr-1 h-3 w-3" /> 16%
              </Badge>
            </div>
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Last month: 2435</p>
          </CardContent>
        </Card>

        {/* New Customers */}
        <Card className="border-none shadow-sm dark:bg-zinc-900">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400">New Customers</span>
              <div className="rounded-full bg-gray-100 p-2 text-gray-600 dark:bg-zinc-800 dark:text-gray-300">
                <Users className="h-4 w-4" />
              </div>
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-gray-900 dark:text-white">537</span>
              <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100 dark:bg-purple-900/30 dark:text-purple-400">
                <ArrowUpRight className="mr-1 h-3 w-3" /> 3%
              </Badge>
            </div>
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Last month: 364</p>
          </CardContent>
        </Card>

        {/* Product Sold */}
        <Card className="border-none shadow-sm dark:bg-zinc-900">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Product Sold</span>
              <div className="rounded-full bg-gray-100 p-2 text-gray-600 dark:bg-zinc-800 dark:text-gray-300">
                <Package className="h-4 w-4" />
              </div>
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-gray-900 dark:text-white">846</span>
              <Badge className="bg-red-100 text-red-700 hover:bg-red-100 dark:bg-red-900/30 dark:text-red-400">
                <ArrowDownRight className="mr-1 h-3 w-3" /> 12%
              </Badge>
            </div>
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Last month: 947</p>
          </CardContent>
        </Card>

        {/* Total Revenue */}
        <Card className="border-none shadow-sm dark:bg-zinc-900">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Revenue</span>
              <div className="rounded-full bg-gray-100 p-2 text-gray-600 dark:bg-zinc-800 dark:text-gray-300">
                <DollarSign className="h-4 w-4" />
              </div>
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-gray-900 dark:text-white">$783.83</span>
              <Badge className="bg-green-100 text-green-700 hover:bg-green-100 dark:bg-green-900/30 dark:text-green-400">
                <ArrowUpRight className="mr-1 h-3 w-3" /> 25%
              </Badge>
            </div>
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Last month: $473.64</p>
          </CardContent>
        </Card>
      </div>

      {/* Analytics Section */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Revenue Analytics (Placeholder for Chart) */}
        <Card className="border-none shadow-sm lg:col-span-2 dark:bg-zinc-900">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg font-bold text-gray-900 dark:text-white">Revenue analytics</CardTitle>
            <Button variant="outline" size="sm" className="h-8 rounded-full border-gray-200 text-xs font-medium dark:border-zinc-700 dark:text-gray-300">
              This Month <ChevronDownIcon className="ml-1 h-3 w-3" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="flex h-[300px] items-end justify-between gap-4 px-4 pb-4">
              {/* Mock Bars */}
              {['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'].map((month, i) => (
                <div key={month} className="flex flex-col items-center gap-2 w-full">
                  {i === 2 && (
                    <div className="mb-2 rounded bg-blue-600 px-2 py-1 text-xs font-bold text-white shadow-lg shadow-blue-200 dark:shadow-none">
                      $78,325
                    </div>
                  )}
                  <div
                    className={`w-full max-w-[40px] rounded-t-xl transition-all ${i === 2 ? 'bg-blue-600' : 'bg-black dark:bg-zinc-700'
                      } ${i > 4 ? 'bg-gray-200 opacity-50 dark:bg-zinc-800' : ''}`}
                    style={{ height: `${[40, 60, 85, 50, 70, 55, 65, 45][i]}%` }}
                  />
                  <span className="text-xs font-medium text-gray-400">{month}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Sales by Traffic Source (Placeholder for Donut) */}
        <Card className="border-none shadow-sm dark:bg-zinc-900">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg font-bold text-gray-900 dark:text-white">Sales by traffic source</CardTitle>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center">
            <div className="relative flex h-64 w-64 items-center justify-center">
              {/* CSS Donut Chart Mock */}
              <div className="relative h-48 w-48 rounded-full border-[24px] border-gray-100 dark:border-zinc-800">
                <div className="absolute inset-0 rounded-full border-[24px] border-transparent border-t-blue-600 border-r-blue-600 rotate-45" />
                <div className="absolute inset-0 rounded-full border-[24px] border-transparent border-l-black dark:border-l-zinc-500 rotate-[-45deg]" />
                <div className="absolute inset-0 rounded-full border-[24px] border-transparent border-b-yellow-400 rotate-[120deg]" />

                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-xs text-gray-500 dark:text-gray-400">Total</span>
                  <span className="text-xl font-bold text-gray-900 dark:text-white">$256.94</span>
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute right-0 top-10 rounded-xl bg-blue-600 p-3 text-white shadow-lg shadow-blue-200 dark:shadow-none">
                <p className="text-sm font-bold">$408.24</p>
                <p className="text-[10px] opacity-80">Orders: 12</p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-blue-600" />
                <span className="text-xs font-medium text-gray-600 dark:text-gray-400">Facebook</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-black dark:bg-zinc-500" />
                <span className="text-xs font-medium text-gray-600 dark:text-gray-400">Twitter</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-yellow-400" />
                <span className="text-xs font-medium text-gray-600 dark:text-gray-400">YouTube</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-gray-200 dark:bg-zinc-700" />
                <span className="text-xs font-medium text-gray-600 dark:text-gray-400">Instagram</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Orders Table */}
      <Card className="border-none shadow-sm dark:bg-zinc-900">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-bold text-gray-900 dark:text-white">Recent orders</CardTitle>
          <div className="flex gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-3 w-3 -translate-y-1/2 text-gray-400" />
              <input
                placeholder="Search"
                className="h-8 rounded-full border border-gray-200 bg-gray-50 pl-8 text-xs focus:border-blue-500 focus:outline-none dark:bg-zinc-800 dark:border-zinc-700 dark:text-white"
              />
            </div>
            <Button variant="outline" size="sm" className="h-8 rounded-full border-gray-200 text-xs font-medium text-gray-600 dark:border-zinc-700 dark:text-gray-300">
              <Filter className="mr-1 h-3 w-3" /> Sort by
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs text-gray-500 dark:text-gray-400">
                <tr>
                  <th className="pb-4 pl-4 font-medium">Order Id</th>
                  <th className="pb-4 font-medium">Date</th>
                  <th className="pb-4 font-medium">Customer</th>
                  <th className="pb-4 font-medium">Category</th>
                  <th className="pb-4 font-medium">Status</th>
                  <th className="pb-4 font-medium">Items</th>
                  <th className="pb-4 font-medium">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-zinc-800">
                <tr className="group hover:bg-gray-50 dark:hover:bg-zinc-800/50">
                  <td className="py-4 pl-4 font-medium text-gray-900 dark:text-white">#7486</td>
                  <td className="py-4 text-gray-500 dark:text-gray-400">3 Mar 2024</td>
                  <td className="py-4 font-medium text-gray-900 dark:text-white">Wade Warren</td>
                  <td className="py-4 text-gray-500 dark:text-gray-400">Shoe, Shirt</td>
                  <td className="py-4">
                    <span className="rounded-full bg-yellow-100 px-2 py-1 text-xs font-medium text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400">Pending</span>
                  </td>
                  <td className="py-4 text-gray-500 dark:text-gray-400">2 items</td>
                  <td className="py-4 font-medium text-gray-900 dark:text-white">$623.50</td>
                </tr>
                <tr className="group hover:bg-gray-50 dark:hover:bg-zinc-800/50">
                  <td className="py-4 pl-4 font-medium text-gray-900 dark:text-white">#7485</td>
                  <td className="py-4 text-gray-500 dark:text-gray-400">4 Mar 2024</td>
                  <td className="py-4 font-medium text-gray-900 dark:text-white">Jenny Wilson</td>
                  <td className="py-4 text-gray-500 dark:text-gray-400">T-Shirt, Jacket</td>
                  <td className="py-4">
                    <span className="rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-700 dark:bg-green-900/30 dark:text-green-400">Complete</span>
                  </td>
                  <td className="py-4 text-gray-500 dark:text-gray-400">5 items</td>
                  <td className="py-4 font-medium text-gray-900 dark:text-white">$864.00</td>
                </tr>
                <tr className="group hover:bg-gray-50 dark:hover:bg-zinc-800/50">
                  <td className="py-4 pl-4 font-medium text-gray-900 dark:text-white">#7484</td>
                  <td className="py-4 text-gray-500 dark:text-gray-400">4 Mar 2024</td>
                  <td className="py-4 font-medium text-gray-900 dark:text-white">Guy Hawkins</td>
                  <td className="py-4 text-gray-500 dark:text-gray-400">Hat, Sunglass</td>
                  <td className="py-4">
                    <span className="rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-700 dark:bg-green-900/30 dark:text-green-400">Complete</span>
                  </td>
                  <td className="py-4 text-gray-500 dark:text-gray-400">3 items</td>
                  <td className="py-4 font-medium text-gray-900 dark:text-white">$245.00</td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function ChevronDownIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}
