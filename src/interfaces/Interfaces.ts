export interface ConvertedImages {
  png: string | ArrayBuffer | null;
  jpg: string | ArrayBuffer | null;
  gif: string | ArrayBuffer | null;
  jpeg: string | ArrayBuffer | null;
}

export interface ImageDimension {
  width: number;
  height: number;
}

export interface ICreateUserResponse {
  email: string;
  first_name: string;
  last_name: string;
  status: boolean;
}

export interface IContactpayload {
  name: string;
  email: string;
  inquire_about: string;
  description: string;
}

export interface MyContext {
  value?: boolean;
  setValue?: React.Dispatch<React.SetStateAction<boolean>>;
  openDropDown?: boolean;
  setOpenDropDown?: React.Dispatch<React.SetStateAction<boolean>>;
  creditsVal?: string | null;
  setCreditsVal?: React.Dispatch<React.SetStateAction<string | null>>;
}

export interface MyContextValue {
  value: boolean;
  setValue: React.Dispatch<React.SetStateAction<boolean>>;
  setOpenDropDown: React.Dispatch<React.SetStateAction<boolean>>;
  setCreditsVal: React.Dispatch<React.SetStateAction<string | null>>;
  creditsVal: string | null;
  openDropDown: boolean;
}
