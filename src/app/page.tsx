import Header from "@/components/Header";
import BreakingBanner from "@/components/BreakingBanner";
import ArticleCard from "@/components/ArticleCard";
import SectionBlock from "@/components/SectionBlock";
import MostReadSidebar from "@/components/MostReadSidebar";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";
import {
  breakingNews,
  leadStory,
  secondaryStories,
  politicsStories,
  worldStories,
  opinionStories,
  mostRead,
} from "@/lib/mock-data";

export default function Home() {
  return (
    <>
      <Header />
      <BreakingBanner article={breakingNews} />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6">
        {/* Top grid: lead story + secondary stories + most read sidebar */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <ArticleCard article={leadStory} size="hero" />
            <div className="mt-8 grid grid-cols-1 gap-8 border-t border-neutral-300 pt-8 sm:grid-cols-3">
              {secondaryStories.map((story) => (
                <ArticleCard key={story.slug} article={story} size="medium" />
              ))}
            </div>
          </div>
          <div className="lg:col-span-4">
            <MostReadSidebar items={mostRead} />
            <Newsletter />
          </div>
        </div>

        <SectionBlock title="Politics" stories={politicsStories} />
        <SectionBlock title="World" stories={worldStories} />
        <SectionBlock title="Opinion" stories={opinionStories} />
      </main>

      <Footer />
    </>
  );
}
