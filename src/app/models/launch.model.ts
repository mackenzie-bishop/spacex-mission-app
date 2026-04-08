export interface LaunchLinksPatch {
  small: string | null;
  large: string | null;
}

export interface LaunchLinks {
  patch: LaunchLinksPatch;
  webcast: string | null;
  article: string | null;
  wikipedia: string | null;
}

export interface SpaceXLaunch {
  id: string;
  name: string;
  date_utc: string;
  success: boolean | null;
  details: string | null;
  upcoming: boolean;
  flight_number: number;
  links: LaunchLinks;
}
