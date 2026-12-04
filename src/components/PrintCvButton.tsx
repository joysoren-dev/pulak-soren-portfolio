"use client";

import React from "react";
import { Printer } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PrintCvButton() {
  return (
    <Button
      variant="paper"
      size="sm"
      onClick={() => window.print()}
      className="print:hidden"
    >
      <Printer className="h-4 w-4" />
      Print / Save PDF
    </Button>
  );
}

