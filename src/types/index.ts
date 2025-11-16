export type MenuItem = {
  name: string;
  url: string;
};

export type HeaderAction = {
  name: string;
  icon: React.ReactNode;
  action: () => void;
};
