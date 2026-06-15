export type RoutePoint = { lat: number; lng: number; name: string };

export type RouteLeg = {
  id: string | number;
  type?: string;
  label?: string;
  tag?: string;
  route?: string;
  detail?: string;
  duration?: string;
  location?: string;
  crowd?: string;
  legIcon?: string;
};

export type FareMatrix = {
  matrixLabel: string;
  standard: number;
  discounted: number;
  standardLabel: string;
  discountedLabel: string;
  updatedAgo: string;
};

export type RoutePlan = {
  legs: RouteLeg[];
  totalDuration: string;
  fare: FareMatrix;
  sectionTitle: string;
};
