import type { LinkItem } from "@/data/profile";

type Props = { link: LinkItem; count?: number };

export default function LinkCard({ link, count }: Props) {
  return (
    <a
      href={`/go/${link.id}`}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-between rounded-3xl border border-white/70 bg-white/50 px-6 py-5 shadow-[0_8px_30px_-12px_rgba(160,90,40,0.25)] backdrop-blur-xl transition duration-200 hover:-translate-y-0.5 hover:bg-white/70 dark:border-white/10 dark:bg-white/5 dark:shadow-[0_8px_30px_-12px_rgba(0,0,0,0.6)] dark:hover:bg-white/10"
    >
      <span>
        <span className="block font-semibold">{link.title}</span>
        {link.description && (
          <span className="block text-sm text-[var(--muted)]">
            {link.description}
          </span>
        )}
      </span>
      {count !== undefined && (
        <span className="ml-4 shrink-0 text-sm text-[var(--muted)]">
          {count.toLocaleString()}회
        </span>
      )}
    </a>
  );
}
