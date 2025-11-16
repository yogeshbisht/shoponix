export type MenuItem = {
  name: string;
  url: string;
};

export type HeaderAction = {
  name: string;
  icon: React.ReactNode;
  action: () => void;
};

export type SocialLink = {
  name: string;
  url: string;
  icon: string;
};
