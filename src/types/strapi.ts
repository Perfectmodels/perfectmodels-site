// Types minimaux alignés sur Strapi v4/v5 (content API)
export type StrapiMedia = {
  url: string;
  alternativeText?: string;
  caption?: string;
  width?: number;
  height?: number;
  formats?: Record<string, { url: string; width: number; height: number }>;
};

export type StrapiItem<T> = {
  id: number;
  attributes: T & {
    createdAt?: string;
    updatedAt?: string;
    publishedAt?: string | null;
  };
};

export type StrapiListResponse<T> = {
  data: StrapiItem<T>[];
  meta: {
    pagination?: { page: number; pageSize: number; pageCount: number; total: number };
  };
};

export type StrapiSingleResponse<T> = {
  data: StrapiItem<T> | null;
  meta?: Record<string, any>;
};

export type Talent = {
  name: string;
  slug: string;
  level?: string;
  bio?: string;
  portrait?: { data?: StrapiItem<StrapiMedia> };
};

export type EventItem = {
  title: string;
  slug: string;
  date?: string;
  location?: string;
  gallery?: { data?: StrapiItem<StrapiMedia>[] };
};

