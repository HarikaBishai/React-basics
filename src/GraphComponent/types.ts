export type PostObjecT = {
  userId: string;
  title: string;
  id: string;
  body: string;
};

export type GraphDataT = {
  userId: string;
  count: number;
  posts: PostObjecT[];
};

export type TooltipT = {
  x: number;
  y: number;
  text: string;
  show: boolean;
};
