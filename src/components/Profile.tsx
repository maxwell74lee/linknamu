type Props = { name: string; bio: string; avatar: string };

export default function Profile({ name, bio, avatar }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="relative flex h-28 w-28 items-center justify-center overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-800">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={avatar}
          alt={`${name} 프로필 사진`}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
      <h1 className="mt-4 text-2xl font-bold">{name}</h1>
      <p className="mt-1 text-neutral-600 dark:text-neutral-400">{bio}</p>
    </header>
  );
}
