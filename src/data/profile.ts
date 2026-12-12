export type LinkItem = {
  id: string;
  title: string;
  url: string;
  description?: string;
};

export const profile = {
  name: "김클로",
  bio: "세계 최강 바이브코더",
  // public/ 아래 이미지 경로. 원하는 사진으로 교체하세요.
  avatar: "/avatar.svg",
};

export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com", description: "코드와 프로젝트" },
  { id: "blog", title: "블로그", url: "https://velog.io", description: "개발 기록" },
  { id: "instagram", title: "Instagram", url: "https://instagram.com", description: "일상 공유" },
  { id: "youtube", title: "YouTube", url: "https://youtube.com", description: "영상 콘텐츠" },
];
