export type TTimelineProps = {
  title: string;
  entries: readonly (readonly string[])[];
};

export type TTimelineItemProps = {
  date: string;
  name: string;
  text: string;
  index: number;
};
