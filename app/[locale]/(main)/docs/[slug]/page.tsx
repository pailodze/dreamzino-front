import { notFound } from "next/navigation";
import { staticPagesService } from "@/features/docs/services/static-pages";
import DocContent from "@/features/docs/components/DocContent";

interface SingleDocPageProps {
  params: Promise<{
    slug: string;
    locale: string;
  }>;
}

const SingleDocPage = async ({ params }: SingleDocPageProps) => {
  const { slug, locale } = await params;

  const staticPage = await staticPagesService.getStaticPage(slug, locale);

  if (!staticPage.ok || !staticPage.data) {
    notFound();
  }

  return (
    <div className="p-6 bg-elevation rounded-[20px]">
      <DocContent content={staticPage.data.content} />
    </div>
  );
};

export default SingleDocPage;
