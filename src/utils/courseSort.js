import { CourseSortModes } from 'data/constants/app';

// Only server-side sort modes are returned. Other values keep the dashboard's own sorting.
export const getCourseSort = () => {
  const sort = new URLSearchParams(window.location.search).get('sort');
  return Object.values(CourseSortModes).includes(sort) ? sort : undefined;
};

export const isPrerequisiteSort = () => getCourseSort() === CourseSortModes.prerequisites;

export default getCourseSort;
