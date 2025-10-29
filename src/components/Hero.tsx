import { Button } from "@/components/ui/button";
import phoneMockup from "@/assets/phone-mockup.png";
import heroBackground from "@/assets/hero-background.png";
import { Heart, ShieldCheck, ArrowRight } from "lucide-react";
const Hero = () => {
  return <section className="pt-32 pb-20 px-6 bg-background bg-cover bg-center bg-no-repeat" style={{
    backgroundImage: `url(${heroBackground})`
  }}>
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h1 className="text-5xl lg:text-6xl font-medium leading-tight font-noto-serif">
              Whether you're here in{" "}
              <span className="text-[#788990]">moment of loss</span>, or{" "}
              <span className="text-[#994214]">gently planning ahead</span>
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-lg">
              We offer space, softness and quiet guidance through uncertain moments
              <span className="text-foreground font-medium">-no pressure, no rush</span>
            </p>

            <div className="flex gap-4 flex-wrap">
              <Button variant="default" size="lg" className="bg-slate-500 hover:bg-slate-600">
                Begin Your Journey
              </Button>
              <Button variant="outline" size="lg" className="group">
                Learn more
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end relative mx-[13px]">
            {/* Floating Card - Gentle Care */}
            <div className="absolute -left-12 top-16 z-10 bg-background border border-border rounded-2xl p-4 shadow-lg flex items-center gap-3 max-w-[200px]">
              <div className="bg-accent/20 rounded-full p-3 flex items-center justify-center">
                <Heart className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="font-semibold text-sm">Gentle Care</p>
                <p className="text-xs text-muted-foreground">With compassion</p>
              </div>
            </div>

            {/* Floating Card - Trusted Service */}
            <div className="absolute -right-8 bottom-24 z-10 bg-background border border-border rounded-2xl p-4 shadow-lg flex items-center gap-3 max-w-[200px]">
              <div className="bg-accent/20 rounded-full p-3 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="font-semibold text-sm">Trusted Service</p>
                <p className="text-xs text-muted-foreground">Since 1985</p>
              </div>
            </div>

            {/* Phone Mockup */}
            <div className="relative z-0">
              <img src={phoneMockup} alt="Digital Legacy Vault mobile app interface" className="w-full max-w-sm drop-shadow-2xl" />
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default Hero;