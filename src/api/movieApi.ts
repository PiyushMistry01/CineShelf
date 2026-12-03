import axios from 'axios';
import type { SearchMovieResult } from '../types/movie';

const tvmazeClient = axios.create({
    baseURL:'https://api.tvmaze.com',
    timeout:8000
})

interface TvMazeSearchItem {
  show: {
    id: number;
    name: string;
    premiered?: string | null;
    genres: string[];
    image?: {
      medium: string;
      original: string;
    } | null;
  };
}
//TVMaze API jo raw JSON bhejti hai, uska exact structure yahan define kiya hai.

export async function searchShowsApi(query:string):Promise<SearchMovieResult[]>{
    const trimmed = query.trim()
    if(!trimmed) return []

    const response = await tvmazeClient.get<TvMazeSearchItem[]>(('/search/shows'),{
        params:{q:trimmed}
    })

    return response.data.map(({ show }) => ({
    externalId: String(show.id),
    title: show.name,
    year: show.premiered ? show.premiered.slice(0, 4) : 'N/A',
    posterUrl:
      show.image?.medium ||
      'https://via.placeholder.com/210x295/1e293b/94a3b8?text=No+Poster',
    genre: show.genres.length > 0 ? show.genres.join(', ') : 'General',
  }));
  
}

//Show Details below

export interface ShowDetails {
  id: string;
  title: string;
  year: string;
  posterUrl: string;
  genres: string;
  summary: string;
  status?: string;
  language?: string;
  rating?: number | null;
}

interface TvMazeShowDetail {
  id: number;
  name: string;
  premiered?: string | null;
  genres: string[];
  summary?: string | null;
  status?: string;
  language?: string;
  rating?: {
    average?: number | null;
  };
  image?: {
    medium: string;
    original: string;
  } | null;
}

function stripHtmlTags(html: string): string {
  return html.replace(/<[^>]*>/g, '').trim();
}

export async function getShowDetailsApi(id: string): Promise<ShowDetails> {
  const response = await tvmazeClient.get<TvMazeShowDetail>(`/shows/${id}`);
  const show = response.data;

  return {
    id: String(show.id),
    title: show.name,
    year: show.premiered ? show.premiered.slice(0, 4) : 'N/A',
    posterUrl:
      show.image?.original ||
      show.image?.medium ||
      'https://via.placeholder.com/420x590/1e293b/94a3b8?text=No+Poster',
    genres: show.genres.length > 0 ? show.genres.join(', ') : 'General',
    summary: show.summary
      ? stripHtmlTags(show.summary)
      : 'Description not available',
    status: show.status,
    language: show.language,
    rating: show.rating?.average ?? null,
  };
}

