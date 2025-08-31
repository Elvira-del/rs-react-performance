export type YearRow = {
  year: number;
  cement_co2: number;
  cement_co2_per_capita: number;
  cumulative_cement_co2: number;
  population: number;
};

export type CountryBlock = {
  iso: string;
  iso_code: string;
  data: YearRow[];
};
