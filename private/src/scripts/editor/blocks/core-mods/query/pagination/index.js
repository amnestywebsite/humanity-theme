import QueryPaginationNextEdit from './next.jsx';
import QueryPaginationPreviousEdit from './previous.jsx';

const { addFilter } = wp.hooks;

addFilter('blocks.registerBlockType', 'amnesty-core', (settings, name) => {
  if (name === 'core/query-pagination-next') {
    return {
      ...settings,
      edit: QueryPaginationNextEdit,
    };
  }

  if (name === 'core/query-pagination-previous') {
    return {
      ...settings,
      edit: QueryPaginationPreviousEdit,
    };
  }

  return settings;
});
