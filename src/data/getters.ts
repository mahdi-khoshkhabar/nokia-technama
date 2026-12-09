import type { Confidence, TimelineEvent, Person, Product } from './types';
import { timeline } from './timeline';
import { people } from './people';
import { products } from './products';
import { sources } from './sources';

const isProd = import.meta.env.PROD;

/** در production رکورد unverified نمایش داده نمی‌شود */
const visible = <T extends { confidence: Confidence }>(rows: T[]) =>
  isProd ? rows.filter((r) => r.confidence !== 'unverified') : rows;

export const getTimeline = (): TimelineEvent[] =>
  visible(timeline).slice().sort((a, b) => a.date.localeCompare(b.date));

export const getEventsByEra = (era: string) =>
  getTimeline().filter((e) => e.era === era);

export const getPeople = (): Person[] => visible(people);
export const getPersonById = (id: string) => getPeople().find((p) => p.id === id);

export const getProducts = (): Product[] =>
  visible(products).slice().sort((a, b) => a.year - b.year);
export const getProductById = (id: string) => getProducts().find((p) => p.id === id);

export const getSources = (ids: string[]) =>
  ids.map((id) => sources.find((s) => s.id === id)).filter(Boolean);
