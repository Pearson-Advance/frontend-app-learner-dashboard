// Only this server-side sort mode is supported. Other values keep the dashboard's own sorting.
export const getCourseSort = () => {
  const sort = new URLSearchParams(window.location.search).get('sort');
  return sort === 'prerequisites' ? sort : undefined;
};

export default getCourseSort;
