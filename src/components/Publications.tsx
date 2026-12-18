import Image from "next/image";
import { FiFileText, FiGithub, FiGlobe } from "react-icons/fi";
import { academic, type Publication } from "@/resources/academic";
import { person } from "@/resources/content";
import { FigureViewer } from "./FigureViewer";

function VenueTag({ venue, year }: Pick<Publication, "venue" | "year">) {
  if (venue === "Preprint") return <span className="venue-tag wip">{venue}</span>;
  if (venue === "Tech Report") return <span className="venue-tag tech-report">{venue}</span>;
  return <span className="venue-tag conference">{venue} {year}</span>;
}

function Authors({ authors }: Pick<Publication, "authors">) {
  if (!authors.length) return null;
  return (
    <p className="publication-authors">
      {authors.map((author, index) => {
        const symbol = author.role === "first" ? "*" : author.role === "second" ? "**" : author.role === "corresponding" ? "†" : "";
        const name = author.name === person.name ? <strong>{author.name}{symbol}</strong> : <>{author.name}{symbol}</>;
        return (
          <span key={author.name} title={author.role === "corresponding" ? "Corresponding author" : undefined}>
            {author.link ? <a href={author.link} target="_blank" rel="noopener noreferrer">{name}</a> : name}
            {index < authors.length - 1 && ", "}
          </span>
        );
      })}
    </p>
  );
}

function isSelected(paper: Publication) {
  return paper.venue !== "Tech Report" && paper.tags.includes("Selected");
}

export function Publications() {
  const papers = academic.publications;
  const hasEqualAuthors = papers.some(paper => paper.authors.some(author => author.role === "first"));
  const hasCorresponding = papers.some(paper => paper.authors.some(author => author.role === "corresponding"));

  return (
    <section className="publications content-section" id="publications" aria-labelledby="publications-title">
      <div className="publications-select">
        <div>
          <h2 className="card-title" id="publications-title">Publications</h2>
          {(hasEqualAuthors || hasCorresponding) && <p className="publications-note">
            {hasEqualAuthors && <span>* Equal contribution</span>}
            {hasCorresponding && <span>† Corresponding author</span>}
          </p>}
        </div>
        {/* The native reset button and checkbox work before React hydrates. */}
        <form className="publication-filter" aria-label="Filter publications" autoComplete="off">
          <button type="reset" aria-controls="publication-list">All</button>
          <label>
            <input type="checkbox" name="selected" aria-controls="publication-list" />
            Selected
          </label>
        </form>
      </div>
      <div className="publications-list" id="publication-list" aria-live="polite">
        {papers.map((paper) => (
          <article className="publication-card" key={paper.id} id={paper.id} data-selected={isSelected(paper)}>
            <a className="publication-image-link" href={paper.fullImage} target="_blank" rel="noopener noreferrer"
              aria-haspopup="dialog" aria-label={`Enlarge figure for ${paper.title}`}>
              <Image src={paper.image} alt={paper.imageAlt} width={288} height={168} loading="lazy" className="publication-image" />
            </a>
            <div className="publication-content">
              <div className="publication-venue">
                <VenueTag venue={paper.venue} year={paper.year} />
                {isSelected(paper) && <span className="selected-mark">#Selected</span>}
              </div>
              <h3 className="publication-title">
                <a href={paper.paper} target="_blank" rel="noopener noreferrer">{paper.title}</a>
              </h3>
              <Authors authors={paper.authors} />
              <div className="publication-details">
                <div className="publication-tags">
                  {paper.tags.filter(tag => tag !== "Selected").map(tag => <span key={tag}>#{tag}</span>)}
                </div>
                <div className="publication-links">
                  <a href={paper.paper} target="_blank" rel="noopener noreferrer"><FiFileText /> Paper</a>
                  {paper.code && <a href={paper.code} target="_blank" rel="noopener noreferrer"><FiGithub /> GitHub</a>}
                  {paper.website && <a href={paper.website} target="_blank" rel="noopener noreferrer"><FiGlobe /> Website</a>}
                  {paper.video && <a href={paper.video} target="_blank" rel="noopener noreferrer">Presentation</a>}
                  {paper.dataset && <a href={paper.dataset} target="_blank" rel="noopener noreferrer">Dataset</a>}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
      <FigureViewer />
    </section>
  );
}
