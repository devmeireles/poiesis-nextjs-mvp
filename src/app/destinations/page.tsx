import * as React from "react";
import { DestinationsPageContent } from "@/features/traveler/destinations-page-content";

export default function DestinationsPage() {
  return (
    <React.Suspense fallback={null}>
      <DestinationsPageContent />
    </React.Suspense>
  );
}
