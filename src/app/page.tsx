import Image from "next/image";
import HeroSection from "../../components/HeroSection";
import FeaturedCourses from "../../components/FeaturedCourses";
import WhyChooseUs from "../../components/WhyChooseUs";
import MusicSchoolTestimonials from "../../components/TestimonialCards";
import { GridBackgroundDemo } from "../../components/ui/grid";
import UpcomingWebinars from "../../components/UpcomingWebinars";
import Instructors from "../../components/Instructors";
import Footer from "../../components/Footer";
import Navbar from "../../components/navbar";


export default function Home() {
  return (
    <>
      <Navbar/>
      <HeroSection></HeroSection>
      <FeaturedCourses></FeaturedCourses>
      <WhyChooseUs></WhyChooseUs>
      <GridBackgroundDemo></GridBackgroundDemo>
      <UpcomingWebinars/>
      <Instructors/>
      <Footer/>

    </>
  );
}
