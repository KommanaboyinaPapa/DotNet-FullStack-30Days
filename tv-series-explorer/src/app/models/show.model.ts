export interface Show {
  id: number;
  name: string;
  language?: string | null;
  genres?: string[] | null;
  rating?: { average: number | null } | null;
  runtime: number | null;
  status?: string | null;
  premiered?: string | null;
  image?: { medium: string | null; original: string | null } | null;
  summary?: string | null;
  officialSite?: string | null;
  url?: string | null;
}

export interface ShowSearchResult {
  score: number;
  show: Show;
}
