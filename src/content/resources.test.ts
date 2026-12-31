import { courses } from './courses';
import { resources } from './resources';

it('has resources for every language we teach', () => {
  expect(Object.keys(resources).sort()).toEqual(Object.keys(courses).sort());
});

it('only links to secure pages, once each', () => {
  for (const list of Object.values(resources)) {
    const urls = list.map(({ url }) => url);
    expect(urls.filter((url) => !url.startsWith('https://'))).toEqual([]);
    expect(new Set(urls).size).toBe(urls.length);
  }
});
