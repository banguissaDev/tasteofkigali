import Image from "next/image";
import CTAButton from "./CTAButton";
import { ArrowUpRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-24 overflow-hidden bg-bg-cream">
      <div className="container-custom relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
          
          {/* Left Column: Text Content */}
          <div className="w-full lg:w-1/2 flex flex-col items-start text-left pt-8 lg:pt-0">
            <h1 className="font-heading text-5xl sm:text-6xl lg:text-[5rem] xl:text-[5.5rem] leading-[0.95] text-primary mb-6 uppercase tracking-tight animate-fade-in-up">
              We Bring Flavors<br />
              To Life At<br />
              Taste of Kigali!
            </h1>
            
            <p className="text-text-body text-lg sm:text-xl max-w-md mb-8 animate-fade-in-up delay-100 font-medium">
              Our recipes, passed down through generations, capture the essence of local cooking.
            </p>
            
            <div className="animate-fade-in-up delay-200">
              <CTAButton
                href="/menu"
                variant="primary"
                size="lg"
                icon={<ArrowUpRight className="w-5 h-5" />}
              >
                Discover All Menu
              </CTAButton>
            </div>
          </div>

          {/* Right Column: Visual Card */}
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end mt-16 lg:mt-0 relative">
            <div className="bg-primary w-full max-w-[400px] aspect-[3/4] rounded-[2rem] relative flex flex-col items-center justify-end pb-12 animate-fade-in-up delay-300">
              
              {/* Overlapping Circular Image */}
              <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-64 h-64 sm:w-72 sm:h-72 rounded-full overflow-hidden border-[12px] border-bg-cream shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80"
                  alt="Delicious food bowl"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 256px, 288px"
                />
              </div>

              {/* Text inside card */}
              <div className="text-center px-6 mt-48">
                <h3 className="font-heading text-4xl sm:text-5xl text-secondary uppercase tracking-tight leading-none mb-4">
                  We Cook<br />
                  Organic & Fresh
                </h3>
                <div className="flex justify-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-white/70"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-white/70"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-white/70"></span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
