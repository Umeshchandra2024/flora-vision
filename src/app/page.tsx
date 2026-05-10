import { Footer } from "@/components/Footer";
import { HeroBanner } from "@/components/HeroBanner";
import { Navbar } from "@/components/Navbar";
import { O2PlantsSection } from "@/components/O2PlantsSection";
import { PlantCard } from "@/components/PlantCard";
import { SectionTitle } from "@/components/SectionTitle";
import { TestimonialCard } from "@/components/TestimonialCard";
import { TrendPlantCard } from "@/components/TrendPlantCard";

const topSelling = [
  {
    name: "Aglaonema plant",
    description:
      "Sculptural leaves with silver veining—thrives in soft light and rewards steady watering.",
    priceLabel: "Rs. 300/-",
    imageSrc:
      "https://images.unsplash.com/photo-1593691509543-55f6c5a8c3c5?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Aglaonema plant with patterned leaves",
  },
  {
    name: "Plantain Lilies",
    description:
      "Broad hosta foliage brings cool tones to shelves; ideal for bright, indirect corners.",
    priceLabel: "Rs. 320/-",
    imageSrc:
      "https://images.unsplash.com/photo-1463937585827-8a1923e1e841?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Lush hosta leaves in a planter",
  },
  {
    name: "Cactus",
    description:
      "Architectural silhouette with minimal care—perfect for sun-drenched studios.",
    priceLabel: "Rs. 280/-",
    imageSrc:
      "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Tall cactus in a terracotta pot",
  },
  {
    name: "Monstera Deliciosa",
    description:
      "Iconic fenestrated leaves that climb gently—pair with a moss pole for vertical drama.",
    priceLabel: "Rs. 450/-",
    imageSrc:
      "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Monstera plant with large split leaves",
  },
  {
    name: "Fiddle Leaf Fig",
    description:
      "Statement tree for airy rooms; loves consistent moisture and a weekly leaf dusting.",
    priceLabel: "Rs. 520/-",
    imageSrc:
      "https://images.unsplash.com/photo-1597055181300-b28a89e597a7?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Fiddle leaf fig in a woven basket",
  },
  {
    name: "Snake Plant",
    description:
      "Vertical blades filter the air quietly—tolerates travel weeks and lower light.",
    priceLabel: "Rs. 260/-",
    imageSrc:
      "https://images.unsplash.com/photo-1517207201634-046c479844c6?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Snake plant with upright leaves",
  },
] as const;

const reviews = [
  {
    name: "Shelly Russel",
    quote:
      "The packaging felt like opening a gallery piece. Every leaf arrived flawless and vibrant.",
    avatarSrc:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
    avatarAlt: "Shelly Russel portrait",
  },
  {
    name: "Luis Rollson",
    quote:
      "Finally a plant shop that respects typography and soil science equally. My loft never looked this calm.",
    avatarSrc:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    avatarAlt: "Luis Rollson portrait",
  },
  {
    name: "Althea Hunt",
    quote:
      "Their O₂ edit transformed my WFH corner. Subtle fragrance, zero clutter, and easy care notes.",
    avatarSrc:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&q=80",
    avatarAlt: "Althea Hunt portrait",
  },
] as const;

export default function Home() {
  return (
    <div id="top" className="min-h-screen bg-flora-bg">
      <Navbar />
      <main>
        <HeroBanner />

        <section
          id="trending"
          className="mx-auto max-w-7xl space-y-10 px-4 py-16 sm:px-6 lg:space-y-14 lg:px-8 lg:py-24"
          aria-labelledby="trending-heading"
        >
          <SectionTitle>
            <span id="trending-heading">Our Trendy plants</span>
          </SectionTitle>
          <div className="grid gap-8 lg:gap-10">
            <TrendPlantCard
              title="For Your Desks Decorations"
              description="Compact silhouettes, soft light tolerance, and pots curated to match warm wood desks."
              priceLabel="Rs. 599/-"
              imageSrc="https://images.unsplash.com/photo-1466781783364-36c955e42a7f?auto=format&fit=crop&w=900&q=80"
              imageAlt="Desk plant in a cream ribbed ceramic pot"
              imageSide="left"
            />
            <TrendPlantCard
              title="For Your Desks Decorations"
              description="Cool-toned glazes and succulents that love bright nooks beside your monitor."
              priceLabel="Rs. 399/-"
              imageSrc="https://images.unsplash.com/photo-1459156212016-c812468e2115?auto=format&fit=crop&w=900&q=80"
              imageAlt="Succulent arrangement in a light blue pot"
              imageSide="right"
            />
          </div>
        </section>

        <section
          id="top-selling"
          className="bg-gradient-to-b from-flora-bg via-flora-surface/30 to-flora-bg px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
          aria-labelledby="selling-heading"
        >
          <div className="mx-auto max-w-7xl space-y-12">
            <SectionTitle>
              <span id="selling-heading">Our Top Selling Plants</span>
            </SectionTitle>
            <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
              {topSelling.map((plant) => (
                <PlantCard key={plant.name} {...plant} />
              ))}
            </div>
          </div>
        </section>

        <section
          className="mx-auto max-w-7xl space-y-12 px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
          aria-labelledby="reviews-heading"
        >
          <SectionTitle>
            <span id="reviews-heading">Customer Review</span>
          </SectionTitle>
          <div className="grid gap-8 md:grid-cols-3">
            {reviews.map((item) => (
              <TestimonialCard key={item.name} {...item} />
            ))}
          </div>
        </section>

        <O2PlantsSection />
      </main>
      <Footer />
    </div>
  );
}
