import SectorPage from "@/components/SectorPage";
import { sectorMetadata } from "@/lib/page-meta";
import { cladding } from "@/lib/sectors";

export const metadata = sectorMetadata(cladding);

export default function Page() {
  return <SectorPage page={cladding} />;
}
