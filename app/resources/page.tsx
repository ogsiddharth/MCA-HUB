import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { driveLinks } from "@/data/drive-links";
import { semesters } from "@/data/semesters";
import { subjects } from "@/data/subjects";
import { getAllResources } from "@/lib/resources";
import { ResourcesLibraryClient } from "@/components/ResourcesLibraryClient";

export const metadata: Metadata = {
  title: "Resources Library",
  description:
    "Search and filter MCA study resources by semester, subject, language (Hinglish & English), and resource type. Open any folder directly on Google Drive.",
};

export default function ResourcesPage() {
  const allResources = getAllResources();

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Resources</span>
          </nav>
          <h1 className="page-hero-title">Resources Library</h1>
          <p className="page-hero-desc">
            Filter study categories by semester, subject, Hinglish or English,
            and resource type. Every card opens Google Drive in a new tab.
          </p>
          <div style={{ marginTop: "1.1rem" }}>
            <a
              href={driveLinks.root}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              Open Main Google Drive Folder
              <ExternalLink size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Suspense
            fallback={
              <p style={{ color: "var(--color-text-secondary)" }}>
                Loading resource library...
              </p>
            }
          >
            <ResourcesLibraryClient
              initialResources={allResources}
              semesters={semesters}
              subjects={subjects}
            />
          </Suspense>
        </div>
      </section>
    </>
  );
}
