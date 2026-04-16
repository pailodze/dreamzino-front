"use client";

import { FC } from "react";
import DOMPurify from "dompurify";

interface DocContentProps {
  content: string;
}

const sanitize = (html: string) =>
  typeof window !== "undefined" ? DOMPurify.sanitize(html) : html;

const DocContent: FC<DocContentProps> = ({ content }) => {
  return (
    <div
      className="prose prose-invert max-w-none font-gilroy prose-headings:font-gilroy prose-p:text-text-secondary-text prose-strong:text-white prose-a:text-primary prose-a:no-underline hover:prose-a:underline"
      dangerouslySetInnerHTML={{
        __html: sanitize(content),
      }}
    />
  );
};

export default DocContent;
