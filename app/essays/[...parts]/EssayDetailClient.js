"use client";
import Link from "next/link";
import { useSettings } from "../../contexts/SettingsContext";
import EssayComments from "../../components/EssayComments";
import SettingsMenu from "../../components/SettingsMenu";
import { formatEssayDate } from "@/lib/formatEssayDate";

export default function EssayDetailClient({ essay, sections, book, children }) {
  const { t, language } = useSettings();
  const chapter = book?.entries[book.index];
  const isContents = book && !chapter;
  const essayUrl = `/essays/${encodeURIComponent(essay.slug)}`;
  const contentsUrl = `${essayUrl}#book-contents`;
  const backUrl = chapter ? contentsUrl : "/";
  const discussion = chapter ? `${essay.slug}/${chapter.id}` : essay.slug;
  const date = chapter ? "" : essay.date;
  const previous = chapter && book.entries[book.index - 1];
  const next = chapter && book.entries[book.index + 1];

  return (
    <div className={`reading-wrapper fade-in${book ? " book-reader" : ""}`}>
      <SettingsMenu />
      <nav className="reading-nav">
        <Link href={backUrl} className="back-link">
          <span className="arrow" aria-hidden="true">←</span> {chapter ? t.backToContents : t.backHome.replace('← ', '')}
        </Link>
      </nav>

      <header className="reading-header">
        {chapter && <p className="book-series" lang="zh-CN">{essay.title}</p>}
        <h1 className="reading-title" id="reading-title" tabIndex={-1} lang="zh-CN">{chapter?.title ?? essay.title}</h1>
        {isContents && essay.excerpt && <p className="book-subtitle" lang="zh-CN">{essay.excerpt}</p>}
        <div className="reading-meta">
          {date && (
            <time className="reading-date" dateTime={date}>
              {formatEssayDate(date, language)}
            </time>
          )}
          {essay.author && <span lang="zh-CN">{date && " · "}{essay.author}</span>}
          {(date || essay.author) && <span aria-hidden="true"> · </span>}
          {chapter && <span>{book.index + 1} / {book.entries.length}<span aria-hidden="true"> · </span></span>}
          <a href="#essay-comments-heading" className="comments-link">{t.commentsHeading}</a>
        </div>
      </header>

      {sections.length > 1 && (
        <details className="essay-toc">
          <summary>{t.articleContents}</summary>
          <nav aria-label={t.articleContents}>
            <ul lang="zh-CN">
              {sections.map(({ id, title, level }) => (
                <li key={id} className={level === 3 ? "toc-subheading" : undefined}>
                  <a href={`#${id}`}>{title}</a>
                </li>
              ))}
            </ul>
          </nav>
        </details>
      )}

      {isContents ? (
        <main>
          {children}
          <nav className="book-contents" aria-labelledby="book-contents">
            <div className="book-contents-heading">
              <h2 id="book-contents" tabIndex={-1}>{t.bookContents}</h2>
              <span>{t.chapterCount.replace("{n}", book.entries.length)}</span>
            </div>
            <ol role="list">
              {book.entries.map(({ id, title }) => (
                <li key={id}>
                  <Link href={`${essayUrl}/${id}`} prefetch={false} lang="zh-CN">
                    {title}<span aria-hidden="true">›</span>
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        </main>
      ) : children}

      <footer className="reading-footer">
        {!isContents && <><div className="reading-divider"></div><p className="end-mark">{t.endMark}</p></>}
        {chapter && (
          <nav className="book-pager" aria-label={t.turnPage}>
            {previous && <Link className="book-previous" rel="prev" href={`${essayUrl}/${previous.id}#reading-title`} title={previous.title}>← {t.previousChapter}</Link>}
            <Link className="book-index-link" href={contentsUrl}>{t.bookContents}</Link>
            {next && <Link className="book-next" rel="next" href={`${essayUrl}/${next.id}#reading-title`} title={next.title}>{t.nextChapter} →</Link>}
          </nav>
        )}
        <EssayComments key={discussion} slug={discussion} />
        <Link href={backUrl} className="back-link">{chapter ? `← ${t.backToContents}` : t.backHome}</Link>
      </footer>
    </div>
  );
}
