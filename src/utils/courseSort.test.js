import { CourseSortModes } from 'data/constants/app';
import { getCourseSort, isPrerequisiteSort } from './courseSort';

const setSearch = (search) => window.history.replaceState({}, '', `/${search}`);

describe('courseSort utils', () => {
  afterEach(() => {
    setSearch('');
  });

  it.each([
    ['no sort param', ''],
    ['an empty sort param', '?sort='],
    ['a client-side sort key', '?sort=title'],
    ['a different case', '?sort=Prerequisites'],
    ['markup', `?sort=${encodeURIComponent('<script>alert(1)</script>')}`],
  ])('ignores %s', (_, search) => {
    setSearch(search);
    expect(getCourseSort()).toBeUndefined();
    expect(isPrerequisiteSort()).toBe(false);
  });

  it('returns the prerequisite mode for ?sort=prerequisites', () => {
    setSearch('?sort=prerequisites');
    expect(getCourseSort()).toBe(CourseSortModes.prerequisites);
    expect(isPrerequisiteSort()).toBe(true);
  });
});
