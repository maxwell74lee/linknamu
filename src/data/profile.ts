export type LinkItem = {
  id: string;
  title: string;
  url: string;
  description?: string;
};

export const profile = {
  name: "김개발",
  bio: "풀스택 개발자 | 요즘에는 AI 개발에 관심이 많아요",
  avatar: "https://placehold.co/150x150/orange/white",
};

export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com", description: "코드와 프로젝트" },
  { id: "blog", title: "블로그", url: "https://velog.io", description: "개발 기록" },
  { id: "instagram", title: "Instagram", url: "https://instagram.com", description: "일상 공유" },
  { id: "youtube", title: "YouTube", url: "https://youtube.com", description: "영상 콘텐츠" },
];
