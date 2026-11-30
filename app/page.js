import { getEssays } from "@/lib/essays";
import HomePageContent from "./components/HomePageContent";
import ReadingFontPreloads from "./components/ReadingFontPreloads";

export const metadata = { alternates: { canonical: "/wuxian/" } };

export default async function Home() {
  const essays = await getEssays();
  return (
    <>
      <ReadingFontPreloads text="吴现无限" />
      <HomePageContent essays={essays} />
    </>
  );
}
