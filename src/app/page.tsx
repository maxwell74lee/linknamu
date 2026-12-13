import LinkCard from "@/components/LinkCard";
import Profile from "@/components/Profile";
import ThemeToggle from "@/components/ThemeToggle";
import { links, profile } from "@/data/profile";
import { getClickCounts } from "@/lib/clicks";

export const dynamic = "force-dynamic";

export default async function Home() {
  const counts = await getClickCounts();
  const hasCounts = Object.keys(counts).length > 0;

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col px-6 py-8">
      <div className="flex justify-end">
        <ThemeToggle />
      </div>
      <div className="mt-6">
        <Profile {...profile} />
      </div>
      <ul className="mt-10 flex flex-col gap-4">
        {links.map((link) => (
          <li key={link.id}>
            <LinkCard link={link} count={hasCounts ? counts[link.id] ?? 0 : undefined} />
          </li>
        ))}
      </ul>
    </main>
  );
}
