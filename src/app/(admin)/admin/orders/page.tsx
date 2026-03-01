import { Search, Filter, MoreHorizontal, ArrowUpDown } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import { Badge } from "@/shared/ui/badge";
import { Checkbox } from "@/shared/ui/checkbox";
import { Card, CardContent, CardHeader } from "@/shared/ui/card";

const orders = [
  {
    id: "#7486",
    customer: "Wade Warren",
    email: "wade.warren@example.com",
    date: "3 Mar 2024",
    status: "Pending",
    total: "$623.50",
    items: 2,
    method: "Credit Card",
  },
  {
    id: "#7485",
    customer: "Jenny Wilson",
    email: "jenny.wilson@example.com",
    date: "4 Mar 2024",
    status: "Completed",
    total: "$864.00",
    items: 5,
    method: "Paypal",
  },
  {
    id: "#7484",
    customer: "Guy Hawkins",
    email: "guy.hawkins@example.com",
    date: "4 Mar 2024",
    status: "Completed",
    total: "$245.00",
    items: 3,
    method: "Credit Card",
  },
  {
    id: "#7483",
    customer: "Kristin Watson",
    email: "kristin.watson@example.com",
    date: "5 Mar 2024",
    status: "Cancelled",
    total: "$120.50",
    items: 1,
    method: "Credit Card",
  },
  {
    id: "#7482",
    customer: "Cody Fisher",
    email: "cody.fisher@example.com",
    date: "5 Mar 2024",
    status: "Processing",
    total: "$450.00",
    items: 2,
    method: "Paypal",
  },
  {
    id: "#7481",
    customer: "Savannah Nguyen",
    email: "savannah.nguyen@example.com",
    date: "6 Mar 2024",
    status: "Completed",
    total: "$980.00",
    items: 4,
    method: "Mastercard",
  },
];

export default function OrdersPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Orders</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Manage and track all your orders here.</p>
        </div>
        <div className="flex items-center gap-2">
           <Button variant="outline" className="dark:bg-zinc-900 dark:border-zinc-700 dark:text-gray-200">Export</Button>
           <Button className="bg-blue-600 hover:bg-blue-700 text-white">Create Order</Button>
        </div>
      </div>

      <Card className="border-none shadow-sm dark:bg-zinc-900">
        <CardHeader className="pb-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-1 items-center gap-2">
              <div className="relative w-full md:w-72">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <Input
                  placeholder="Search orders..."
                  className="pl-10 rounded-full border-gray-200 bg-gray-50 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white"
                />
              </div>
              <Button variant="outline" size="icon" className="shrink-0 rounded-full border-gray-200 dark:border-zinc-700 dark:text-gray-300">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="cursor-pointer rounded-full px-4 py-1.5 hover:bg-gray-200 dark:bg-zinc-800 dark:text-gray-300 dark:hover:bg-zinc-700">All</Badge>
              <Badge variant="outline" className="cursor-pointer rounded-full px-4 py-1.5 border-gray-200 text-gray-500 hover:bg-gray-50 dark:border-zinc-700 dark:text-gray-400 dark:hover:bg-zinc-800">Completed</Badge>
              <Badge variant="outline" className="cursor-pointer rounded-full px-4 py-1.5 border-gray-200 text-gray-500 hover:bg-gray-50 dark:border-zinc-700 dark:text-gray-400 dark:hover:bg-zinc-800">Pending</Badge>
              <Badge variant="outline" className="cursor-pointer rounded-full px-4 py-1.5 border-gray-200 text-gray-500 hover:bg-gray-50 dark:border-zinc-700 dark:text-gray-400 dark:hover:bg-zinc-800">Cancelled</Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border border-gray-100 dark:border-zinc-800">
            <Table>
              <TableHeader className="bg-gray-50 dark:bg-zinc-800/50">
                <TableRow className="hover:bg-transparent dark:border-zinc-800">
                  <TableHead className="w-[50px]">
                    <Checkbox className="border-gray-300 dark:border-zinc-600 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600" />
                  </TableHead>
                  <TableHead className="font-medium text-gray-500 dark:text-gray-400">Order ID</TableHead>
                  <TableHead className="font-medium text-gray-500 dark:text-gray-400">
                    <div className="flex items-center gap-1 cursor-pointer hover:text-gray-700 dark:hover:text-gray-200">
                      Date <ArrowUpDown className="h-3 w-3" />
                    </div>
                  </TableHead>
                  <TableHead className="font-medium text-gray-500 dark:text-gray-400">Customer</TableHead>
                  <TableHead className="font-medium text-gray-500 dark:text-gray-400">Status</TableHead>
                  <TableHead className="font-medium text-gray-500 dark:text-gray-400">Total</TableHead>
                  <TableHead className="font-medium text-gray-500 dark:text-gray-400">Payment</TableHead>
                  <TableHead className="text-right font-medium text-gray-500 dark:text-gray-400">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orders.map((order) => (
                  <TableRow key={order.id} className="hover:bg-gray-50 dark:hover:bg-zinc-800/50 dark:border-zinc-800">
                    <TableCell>
                      <Checkbox className="border-gray-300 dark:border-zinc-600 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600" />
                    </TableCell>
                    <TableCell className="font-medium text-gray-900 dark:text-white">{order.id}</TableCell>
                    <TableCell className="text-gray-500 dark:text-gray-400">{order.date}</TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-medium text-gray-900 dark:text-white">{order.customer}</span>
                        <span className="text-xs text-gray-500 dark:text-gray-500">{order.email}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant="secondary" 
                        className={`
                          rounded-full px-2 py-0.5 text-xs font-medium border-0
                          ${order.status === 'Completed' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : ''}
                          ${order.status === 'Pending' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' : ''}
                          ${order.status === 'Processing' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' : ''}
                          ${order.status === 'Cancelled' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' : ''}
                        `}
                      >
                        {order.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-medium text-gray-900 dark:text-white">{order.total}</TableCell>
                    <TableCell className="text-gray-500 dark:text-gray-400">{order.method}</TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="dark:bg-zinc-900 dark:border-zinc-800">
                          <DropdownMenuLabel className="dark:text-white">Actions</DropdownMenuLabel>
                          <DropdownMenuItem className="cursor-pointer dark:text-gray-300 dark:focus:bg-zinc-800">View details</DropdownMenuItem>
                          <DropdownMenuItem className="cursor-pointer dark:text-gray-300 dark:focus:bg-zinc-800">Edit order</DropdownMenuItem>
                          <DropdownMenuSeparator className="dark:bg-zinc-800" />
                          <DropdownMenuItem className="cursor-pointer text-red-600 dark:text-red-400 dark:focus:bg-zinc-800">Delete order</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <div className="flex items-center justify-between space-x-2 py-4">
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Showing 1-6 of 30 orders
            </div>
            <div className="space-x-2">
              <Button variant="outline" size="sm" className="dark:bg-zinc-900 dark:border-zinc-700 dark:text-gray-300">Previous</Button>
              <Button variant="outline" size="sm" className="dark:bg-zinc-900 dark:border-zinc-700 dark:text-gray-300">Next</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
