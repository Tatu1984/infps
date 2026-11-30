import { ReactNode } from "react";
import { PageHeader } from "./PageHeader";

interface PageLayoutProps {
  children: ReactNode;
  tag: string;
  title: string;
  titleAccent: string;
  description?: string;
}

export const PageLayout = ({
  children,
  tag,
  title,
  titleAccent,
  description,
}: PageLayoutProps) => {
  return (
    <div className="page-container">
      <PageHeader tag={tag} title={`${title} ${titleAccent}`.trim()} lead={description} />
      <section className="page-content">{children}</section>
    </div>
  );
};
