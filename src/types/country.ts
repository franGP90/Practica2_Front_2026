type NativeName = {
  [languageCode: string]: {
    official: string;
    common: string;
  };
};

type CountryName = {
  common: string;
  official: string;
  nativeName: NativeName;
};

type Currency = {
  name: string;
  symbol: string;
};

export type CountryType = {
  flag: string;
  name: CountryName;
  capital: string[];
  subregion: string;
  population: number;
};
