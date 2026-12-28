import { CinematicBackground } from "../components/CinematicBackground";
import { FeaturedDishes } from "../components/FeaturedDishes";
import { Hero } from "../components/Hero";
import { OpeningHours } from "../components/OpeningHours";

interface HomeProps {
  menuOpen: boolean;
  onOpenMenu: () => void;
  selectedLanguage: string;
  onSelectLanguage: (code: string) => void;
  onUnconfiguredAction: (title: string, message: string) => void;
}

export function Home({
  menuOpen,
  onOpenMenu,
  selectedLanguage,
  onSelectLanguage,
  onUnconfiguredAction,
}: HomeProps) {
  return (
    <main className="karam-page-bg flex flex-col justify-between">
      <Hero
        menuOpen={menuOpen}
        onOpenMenu={onOpenMenu}
        selectedLanguage={selectedLanguage}
        onSelectLanguage={onSelectLanguage}
      />

      {/* Starts at exact 0px seam beneath the Hero with zero overlap behind Hero media */}
      <div className="relative z-10 w-full">
        <CinematicBackground mode="section" />
        <div className="relative z-10 flex flex-col justify-between">
          <FeaturedDishes />
          <OpeningHours onUnconfiguredAction={onUnconfiguredAction} showCookieLink />
        </div>
      </div>
    </main>
  );
}
