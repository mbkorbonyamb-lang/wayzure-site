import { WayKit, waykitMeta } from "@/views/waykit";

export const metadata = waykitMeta("en");

export default function Page() {
  return <WayKit locale="en" />;
}
