export interface Film {
  title: string;
  episode_id: number;
  opening_crawl: string;
  director: string;
  producer: string;
  release_date: string;
  url: string;
}


const BASE_URL = "https://swapi.dev/api/films/";

export const fetchFilmById = async (id: string | number): Promise<Film> => {
  const res = await fetch(`${BASE_URL}${id}/`);
  if (!res.ok) throw new Error(`Failed to fetch film with id ${id}`);
  return res.json();
};

export const fetchAllFilms = async (): Promise<Film[]> => {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error("Failed to fetch films");
  const data = await res.json();
  return data.results;
};
