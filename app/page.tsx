import Image from "next/image";
import MainBanner from "./components/MainBanner";
import AboutContent from "./components/AboutContent";
export default function Home() {
  return (
      <>
      <MainBanner />
      <AboutContent/>
    </>
  );
}
