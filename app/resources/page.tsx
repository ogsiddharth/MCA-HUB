import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { semesters } from "@/data/semesters";
import { subjects } from "@/data/subjects";
import { getAllResources, getPlatformStats } from "@/lib/resources";
import { ResourcesLibraryClient } from "@/components/ResourcesLibraryClient";

export const metadata: Metadata = {
  title: "Resources Library",
  description:
    "Search and filter free MCA study notes, important definitions, quick revision PDFs, and PYQs by semester, subject, language, and type.",
};

export default function ResourcesPage() {
  const allResources = getAllResources({ includeUnavailable: true });
  const stats = getPlatformStats();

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
            Browse {stats.totalAvailableResources} verified PDFs across{" "}
            {stats.totalSubjectsWithResources} subjects in Hinglish and English.
            Search by subject name, code, or topic keyword.
          </p>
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
