"use client";
import Link from "next/link";
import { useSettings } from "../../contexts/SettingsContext";
import EssayComments from "../../components/EssayComments";
import SettingsMenu from "../../components/SettingsMenu";
import { formatEssayDate } from "@/lib/formatEssayDate";

export default function EssayDetailClient({ essay, sections, children }) {
  const { t, language } = useSettings();

  return (
    <div className="reading-wrapper fade-in">
      <SettingsMenu />
      <nav className="reading-nav">
        <Link href="/" className="back-link">
          <span className="arrow">←</span> {t.backHome.replace('← ', '')}
        </Link>
      </nav>

      <header className="reading-header">
        <h1 className="reading-title" lang="zh-CN">{essay.title}</h1>
        <div className="reading-meta">
          {essay.date && (
            <time className="reading-date" dateTime={essay.date}>
              {formatEssayDate(essay.date, language)}
            </time>
          )}
          {essay.author && <span lang="zh-CN">{essay.date && " · "}{essay.author}</span>}
          {(essay.date || essay.author) && <span aria-hidden="true"> · </span>}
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

      {children}

      <footer className="reading-footer">
        <div className="reading-divider"></div>
        <p className="end-mark">{t.endMark}</p>
        <EssayComments key={essay.slug} slug={essay.slug} />
        <Link href="/" className="back-link">{t.backHome}</Link>
      </footer>
    </div>
  );
}
