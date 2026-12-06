export type Comment = {
  id: string;
  comment: string;
  date: string;
  rating: number;
  user: {
    id: number;
    name: string;
    avatarUrl: string;
    isPro: boolean;
  };
};
