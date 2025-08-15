import Link from "next/link";
import { Card, CardContent } from "./ui/card";
import Badge from "./ui/badge";
import { formatDateRange } from "@/lib/utils";

export default function ProjectCard({
  id,
  slug,
  title,
  summary,
  tags,
  techs,
  start_date,
  end_date,
  is_ongoing,
}: any) {
  const href = slug ? `/projects/${slug}` : "#";
  return (
    <Link href={href} className="block">
      <Card className="h-full hover:shadow-lg transition">
        <CardContent>
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
            <span className="text-xs text-slate-500">
              {formatDateRange(start_date, end_date, is_ongoing)}
            </span>
          </div>
          <p className="mt-2 text-sm text-slate-600 line-clamp-3">{summary}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {tags?.slice(0, 3).map((t: string) => (
              <Badge key={t}>{t}</Badge>
            ))}
            {techs?.slice(0, 3).map((t: string) => (
              <Badge key={t} className="bg-brand-50 text-brand-800">
                {t}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
