export type YearRow = {
  year: number;
  cement_co2: number;
  cement_co2_per_capita: number;
  cumulative_cement_co2: number;
  population: number;
};

export type CountryRow = {
  iso_code: string;
  data: YearRow[];
};

export type Country = {
  iso: string;
  data: CountryRow;
};
