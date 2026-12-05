import { IPGallery } from "@/components/organisms/IPGallery";

export const metadata = {
  title: "Labs | Compassionate Design",
  description:
    "Explore our portfolio of intellectual properties — SDK products, investment opportunities, and the games, stories and tools we are building in the lab.",
};

export default function LabsPage() {
  return (
    <main className="pt-24">
      <IPGallery />
    </main>
  );
}
