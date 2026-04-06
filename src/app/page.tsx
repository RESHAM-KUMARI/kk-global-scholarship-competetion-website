import HeroSection from "@/components/HeroSection";
import AwardSection from "@/components/AwardSection";
import ScholarshipCategories from "@/components/ScholarshipCategories";
import PrizeLevels from "@/components/PrizeLevels";
import SubjectsSection from "@/components/SubjectsSection";
import RulesSection from "@/components/RulesSection";
import CompetitionStructure from "@/components/CompetitionStructure";
import DualCompetitionTrack from "@/components/DualCompetitionTrack";


export default function Home() {
  return (
    <>
      <HeroSection />
      <AwardSection/>
      <ScholarshipCategories />
      <PrizeLevels />
      <SubjectsSection />
      <RulesSection />
      <CompetitionStructure />
      <DualCompetitionTrack/>
    </>
  );
}