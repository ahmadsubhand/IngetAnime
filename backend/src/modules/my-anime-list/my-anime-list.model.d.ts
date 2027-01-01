import { AnimeStatus, ListStatus } from '../../generated/prisma/enums';

// MAL Auth Types

interface MalToken {
  token_type: 'Bearer';
  access_token: string;
  refresh_token: string;
  expires_in: number;
}

interface MalProfile {
  id: number;
  name: string;
  gender?: 'male' | 'female';
  birthday: string;
  location: string;
  joined_at: string;
  picture?: string;
}

interface MalError {
  error: string;
  message?: string;
  hint?: string;
}

interface JikanError {
  status: number;
  type: string;
  message: string;
  error: string;
  report_url: string;
}

// MAL Anime

interface Picture {
  medium: string;
  large: string;
}

interface Genre {
  id: number;
  name: string;
}

interface Studio {
  id: number;
  name: string;
}

interface AlternativeTitles {
  synonyms: string[];
  en?: string;
  ja?: string;
}

interface StartSeason {
  year: number;
  season: 'winter' | 'spring' | 'summer' | 'fall';
}

interface Broadcast {
  day_of_the_week: string;
  start_time: string;
}

interface MalAnime {
  id: number;
  title: string;
  main_picture: {
    medium: string;
    large: string;
  };
  alternative_titles?: AlternativeTitles;
  start_date?: string;
  end_date?: string;
  synopsis?: string;
  mean?: number;
  rank?: number;
  popularity?: number;
  num_list_users?: number;
  num_scoring_users?: number;
  nsfw?: 'white' | 'gray' | 'black';
  created_at?: string;
  updated_at?: string;
  media_type?: 'tv' | 'movie' | 'ova' | 'ona' | 'special';
  status?: AnimeStatus;
  genres?: Genre[];
  my_list_status?: MalStatus;
  num_episodes?: number;
  start_season?: StartSeason;
  broadcast?: Broadcast;
  source?: string;
  average_episode_duration?: number;
  rating?: string;
  pictures?: Picture[];
  background?: string;
  // related_anime?: RelatedAnime[];
  // related_manga?: unknown[];
  // recommendations?: Recommendation[];
  // studios?: Studio[];
  // statistics?: AnimeStatistics;
}

interface AllMalAnime {
  data: {
    node: MalAnime;
  }[];
  paging?: {
    prev?: string;
    next?: string;
  };
}

interface JikanImageFormat {
  image_url: string | null;
  small_image_url: string | null;
  large_image_url: string | null;
}

interface JikanImages {
  jpg: JikanImageFormat;
  webp: JikanImageFormat;
}

interface JikanTrailer {
  youtube_id: string | null;
  url: string | null;
  embed_url: string | null;
}

interface JikanTitle {
  type: string;
  title: string;
}

interface JikanAiredDate {
  day: number | null;
  month: number | null;
  year: number | null;
}

interface JikanAired {
  from: string | null;
  to: string | null;
  prop: {
    from: JikanAiredDate;
    to: JikanAiredDate;
    string: string | null;
  };
}

interface JikanBroadcast {
  day: string | null;
  time: string | null;
  timezone: string | null;
  string: string | null;
}

interface JikanEntity {
  mal_id: number;
  type: string;
  name: string;
  url: string;
}

type JikanAnimeType =
  | 'TV'
  | 'OVA'
  | 'Movie'
  | 'Special'
  | 'ONA'
  | 'Music'
  | 'CM'
  | 'PV'
  | 'TV Special';

type JikanAnimeStatus =
  'Finished Airing' | 'Currently Airing' | 'Not yet aired';

type JikanAnimeRating =
  | 'G - All Ages'
  | 'PG - Children'
  | 'PG-13 - Teens 13 or older'
  | 'R - 17+ (violence & profanity)'
  | 'R+ - Mild Nudity'
  | 'Rx - Hentai';

type JikanSeason = 'summer' | 'winter' | 'spring' | 'fall';

interface JikanAnime {
  mal_id: number;
  url: string;
  images: JikanImages;
  trailer?: JikanTrailer;
  approved: boolean;
  titles: JikanTitle[];
  title: string;
  title_english?: string | null;
  title_japanese?: string | null;
  title_synonyms: string[];
  type?: JikanAnimeType | null;
  source?: string | null;
  episodes?: number | null;
  status?: JikanAnimeStatus | null;
  airing: boolean;
  aired: JikanAired;
  duration?: string | null;
  rating?: JikanAnimeRating | null;
  score?: number | null;
  scored_by?: number | null;
  rank?: number | null;
  popularity?: number | null;
  members?: number | null;
  favorites?: number | null;
  synopsis?: string | null;
  background?: string | null;
  season?: JikanSeason | null;
  year?: number | null;
  broadcast?: JikanBroadcast;
  producers?: JikanEntity[];
  licensors?: JikanEntity[];
  studios?: JikanEntity[];
  genres?: JikanEntity[];
  explicit_genres?: JikanEntity[];
  themes?: JikanEntity[];
  demographics?: JikanEntity[];
}

interface JikanPagination {
  last_visible_page: number;
  has_next_page: boolean;
  current_page: number;
  items: {
    count: number;
    total: number;
    per_page: number;
  };
}

interface AllJikanAnime {
  data: JikanAnime[];
  pagination: JikanPagination;
}

interface MalStatusRequest {
  status?: ListStatus;
  num_watched_episodes?: number;
  score?: number;
  start_date?: string | null;
  finish_date?: string | null;
}

interface MalStatus {
  status: ListStatus;
  score: number;
  num_episodes_watched: number;
  is_rewatching: boolean;
  updated_at: string;
  start_date?: string;
  finish_date?: string;
  // priority: 0;
  // num_times_rewatched: 0;
  // rewatch_value: 0;
  // tags: [];
  // comments: '';
}

interface AllMalStatus {
  my_list_status: (MalStatus & { malId: MalAnime['id'] })[];
  paging?: {
    prev?: string;
    next?: string;
  };
}
