import Image from "next/image";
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
    imageSrc: "/images/aglaonema.png",
    imageAlt: "Aglaonema plant with patterned leaves",
  },
  {
    name: "Plantain Lilies",
    description:
      "Broad hosta foliage brings cool tones to shelves; ideal for bright indirect corners.",
    priceLabel: "Rs. 320/-",
    imageSrc: "/images/plantain-lilies.png",
    imageAlt: "Hosta plantain lily with broad green leaves",
  },
  {
    name: "Cactus",
    description:
      "Architectural silhouette with minimal care — perfect for sun-drenched studios.",
    priceLabel: "Rs. 280/-",
    imageSrc: "/images/cactus.png",
    imageAlt: "Tall cactus in a terracotta pot",
  },
  {
    name: "Monstera Deliciosa",
    description:
      "Iconic fenestrated leaves that climb gently—pair with a moss pole for vertical drama.",
    priceLabel: "Rs. 450/-",
    imageSrc: "/images/monstera.png",
    imageAlt: "Monstera plant with large split leaves",
  },
  {
    name: "Fiddle Leaf Fig",
    description:
      "Statement tree for airy rooms; loves consistent moisture and a weekly leaf dusting.",
    priceLabel: "Rs. 520/-",
    imageSrc: "/images/fiddle-leaf.png",
    imageAlt: "Fiddle leaf fig in a woven basket",
  },
  {
    name: "Snake Plant",
    description:
      "Vertical blades filter the air quietly — tolerates travel weeks and lower light.",
    priceLabel: "Rs. 260/-",
    imageSrc: "/images/snake-plant.png",
    imageAlt: "Snake plant with upright variegated leaves",
  },
];

const reviews = [
  {
    name: "Shelly Russel",
    quote:
      "The packaging felt like opening a gallery piece. Every leaf arrived flawless and vibrant.",
    avatarSrc: "/images/avatar-1.png",
    avatarAlt: "Shelly Russel portrait",
  },
  {
    name: "Luis Rollson",
    quote:
      "Finally a plant shop that respects typography and soil science equally. My loft never looked this calm.",
    avatarSrc: "/images/avatar-2.png",
    avatarAlt: "Luis Rollson portrait",
  },
  {
    name: "Althea Hunt",
    quote:
      "Their O2 edit transformed my WFH corner. Subtle fragrance, zero clutter, and easy care notes.",
    avatarSrc: "/images/avatar-3.png",
    avatarAlt: "Althea Hunt portrait",
  },
];

const trendyBackdrop =
  "https://images.unsplash.com/photo-1518335935020-cfd6580c1ab4?auto=format&fit=crop&w=1600&q=80";
const topSellingBackdrop =
  "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1800&q=80";
const reviewBackdrop =
  "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1600&q=80";

export default function Home() {
  return (
    <div id="top" className="relative min-h-screen bg-flora-bg">
      <Navbar />
      <main>
        <HeroBanner />

        <section
          id="trending"
          className="relative isolate mx-auto max-w-7xl space-y-12 px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
          aria-labelledby="trending-heading"
        >
          <Image
            src={trendyBackdrop}
            alt=""
            fill
            aria-hidden
            sizes="100vw"
            className="-z-10 rounded-3xl object-cover opacity-[0.07] blur-sm"
          />
          <SectionTitle>
            <span id="trending-heading">Our Trendy plants</span>
          </SectionTitle>
          <div className="grid gap-8 lg:gap-10">
            <TrendPlantCard
              title="For Your Desks Decorations"
              description="Compact silhouettes, soft light tolerance, and pots curated to match warm wood desks."
              priceLabel="Rs. 399/-"
              imageSrc="/images/trendy-cream-pot.png"
              imageAlt="Leafy plant in a cream ribbed ceramic pot"
              imageSide="left"
            />
            <TrendPlantCard
              title="For Your Desks Decorations"
              description="Cool-toned glazes and succulents that love bright nooks beside your monitor."
              priceLabel="Rs. 599/-"
              imageSrc="/images/trendy-blue-pot.png"
              imageAlt="Aloe succulent in a glossy blue pot"
              imageSide="right"
            />
          </div>
        </section>

        <section
          id="top-selling"
          className="relative isolate px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
          aria-labelledby="selling-heading"
        >
          <Image
            src={topSellingBackdrop}
            alt=""
            fill
            aria-hidden
            sizes="100vw"
            className="-z-10 object-cover opacity-[0.06] mix-blend-luminosity"
          />
          <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-flora-bg/70 via-flora-bg to-flora-bg" />
          <div className="mx-auto max-w-7xl space-y-14">
            <SectionTitle>
              <span id="selling-heading">Our Top Selling Plants</span>
            </SectionTitle>
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {topSelling.map((plant) => (
                <PlantCard key={plant.name} {...plant} />
              ))}
            </div>
          </div>
        </section>

        <section
          className="relative isolate mx-auto max-w-7xl space-y-12 px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
          aria-labelledby="reviews-heading"
        >
          <Image
            src={reviewBackdrop}
            alt=""
            fill
            aria-hidden
            sizes="100vw"
            className="-z-10 rounded-3xl object-cover opacity-[0.05]"
          />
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
