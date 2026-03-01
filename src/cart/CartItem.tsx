export function CartItem() {
  return (
    <div className="flex items-center gap-4 py-4 border-b">
      <div className="h-16 w-16 bg-muted rounded" />
      <div className="flex-1">
        <h3 className="font-semibold">Course Title</h3>
        <p className="text-sm text-muted-foreground">$99.00</p>
      </div>
    </div>
  );
}
