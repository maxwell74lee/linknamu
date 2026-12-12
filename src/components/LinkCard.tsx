import type { LinkItem } from "@/data/profile";

type Props = { link: LinkItem; count?: number };

export default function LinkCard({ link, count }: Props) {
  return (
    <a
      href={`/go/${link.id}`}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-between rounded-2xl border border-neutral-300 bg-white px-5 py-4 transition hover:-translate-y-0.5 hover:shadow-md dark:border-neutral-700 dark:bg-neutral-900"
    >
      <span>
        <span className="block font-semibold">{link.title}</span>
        {link.description && (
          <span className="block text-sm text-neutral-500 dark:text-neutral-400">
            {link.description}
          </span>
        )}
      </span>
      {count !== undefined && (
        <span className="ml-4 shrink-0 text-sm text-neutral-500 dark:text-neutral-400">
          {count.toLocaleString()}회
        </span>
      )}
    </a>
  );
}
