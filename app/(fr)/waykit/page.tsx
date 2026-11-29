import { WayKit, waykitMeta } from "@/views/waykit";

export const metadata = waykitMeta("fr");

export default function Page() {
  return <WayKit locale="fr" />;
}
