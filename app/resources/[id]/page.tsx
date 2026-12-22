import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { resources } from "@/data/resources";
import { formatFileSize, getResourceById } from "@/lib/resources";
import { PdfViewer } from "@/components/PdfViewer";

interface ResourcePageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return resources.map((resource) => ({ id: resource.id }));
}

export async function generateMetadata({
  params,
}: ResourcePageProps): Promise<Metadata> {
  const { id } = await params;
  const resource = getResourceById(id);

  if (!resource) {
    return { title: "Resource Not Found" };
  }

  return {
    title: `${resource.title} (${resource.language})`,
    description: resource.description,
  };
}

export default async function ResourceViewerPage({
  params,
}: ResourcePageProps) {
  const { id } = await params;
  const resource = getResourceById(id);

  if (!resource) {
    notFound();
  }

  const fileSizeLabel = formatFileSize(resource.fileSizeBytes);

  return (
    <section className="section">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/resources">Resources</Link>
          <span aria-hidden="true">/</span>
          <Link href={`/subjects/${resource.subject.slug}`}>
            {resource.subject.shortName}
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{resource.language} PDF</span>
        </nav>

        <PdfViewer resource={resource} fileSizeLabel={fileSizeLabel} />
      </div>
    </section>
  );
}
