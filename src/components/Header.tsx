import Image from "next/image";
import { Navigation } from "./Navigation";
import { academic } from "@/resources/academic";
import { person } from "@/resources/content";

const navigation = [
  { id: "about", label: "About", visible: true },
  { id: "news", label: "News", visible: academic.news.length > 0 },
  { id: "publications", label: "Publications", visible: academic.publications.length > 0 },
  { id: "internship", label: "Internship", visible: academic.experience.length > 0 },
  { id: "education", label: "Education", visible: academic.education.length > 0 },
  { id: "awards", label: "Awards", visible: academic.awards.length > 0 },
  { id: "more", label: "More", visible: academic.service.length > 0 },
].filter((item) => item.visible);

export function Header() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="header-wrapper">
        <div className="header-container">
          <a className="header-name" href="#about">
            <Image src="/images/thumbs/header-panda.webp" alt="" width={36} height={36} loading="eager" />
            {person.name}
          </a>
          <Navigation items={navigation} />
        </div>
      </header>
    </>
  );
}
