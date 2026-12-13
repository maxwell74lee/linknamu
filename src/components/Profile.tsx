type Props = { name: string; bio: string; avatar: string };

export default function Profile({ name, bio, avatar }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="relative flex h-28 w-28 items-center justify-center overflow-hidden rounded-full bg-white/60 shadow-[0_12px_32px_-8px_rgba(160,90,40,0.45)] ring-4 ring-white/70 dark:bg-white/10 dark:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.7)] dark:ring-white/15">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={avatar}
          alt={`${name} 프로필 사진`}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
      <h1 className="mt-5 text-2xl font-bold tracking-tight">{name}</h1>
      <p className="mt-2 max-w-xs text-balance text-[15px] leading-relaxed text-[var(--muted)]">{bio}</p>
    </header>
  );
}
