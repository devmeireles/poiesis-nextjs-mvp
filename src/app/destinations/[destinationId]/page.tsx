import { DestinationDetailPageContent } from "@/features/traveler/destination-detail-page-content";

export default async function DestinationDetailPage({ params }: { params: Promise<{ destinationId: string }> }) {
  const { destinationId } = await params;
  return <DestinationDetailPageContent destinationId={destinationId} />;
}
