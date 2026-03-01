"use client";

import { DotSpinner } from "ldrs/react";
import "ldrs/react/DotSpinner.css";

export default function FullScreenLoader() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white dark:bg-zinc-950">
      <DotSpinner size="40" speed="0.9" color="#3b82f6" />
    </div>
  );
}
