const { omit } = lodash;
const { __, sprintf } = wp.i18n;
const { addFilter } = wp.hooks;
const { createHigherOrderComponent, useDebounce } = wp.compose;
const { useCallback, useMemo, useState } = wp.element;
const { useSelect } = wp.data;
const { store: coreStore, useEntityRecords } = wp.coreData;
const { InspectorControls } = wp.blockEditor;
const { Button, ComboboxControl, Flex, FlexBlock, PanelBody } = wp.components;
const { decodeEntities } = wp.htmlEntities;

const MAX_POSTS = 100;
const RECENT_POSTS = 10;
const SEARCH_POSTS = 20;
const FIELDS = 'id,title';
const EMPTY = [];

const move = (list, from, to) => {
  const next = [...list];
  next.splice(to, 0, next.splice(from, 1)[0]);
  return next;
};

/**
 * Sidebar panel for picking the posts a Query Loop shows, in order.
 */
const PostPicker = ({ attributes: { query }, setAttributes }) => {
  const [filter, setFilter] = useState('');
  const [search, setSearch] = useState('');
  const onSearch = useDebounce(setSearch, 300);
  const include = query.include || EMPTY;
  const canAdd = include.length < MAX_POSTS;
  const sortedIds = useMemo(() => [...include].sort((a, b) => a - b), [include]);

  const update = (ids) =>
    setAttributes({ query: ids.length ? { ...query, include: ids } : omit(query, ['include']) });

  const filterPosts = (value) => {
    setFilter(value);

    if (value) {
      onSearch(value);
    } else {
      onSearch.cancel();
      setSearch('');
    }
  };

  const { records: results, hasResolved } = useEntityRecords(
    'postType',
    query.postType,
    {
      _fields: FIELDS,
      exclude: sortedIds,
      ...(search
        ? { search, search_columns: ['post_title'], per_page: SEARCH_POSTS }
        : { per_page: RECENT_POSTS }),
    },
    { enabled: canAdd },
  );

  const selected = useSelect(
    (select) =>
      sortedIds.length
        ? select(coreStore).getEntityRecords('postType', query.postType, {
            _fields: FIELDS,
            include: sortedIds,
            per_page: MAX_POSTS,
          })
        : EMPTY,
    [sortedIds, query.postType],
  );

  const isLoading = !hasResolved || filter !== search;

  const options = useMemo(
    () =>
      isLoading
        ? EMPTY
        : (results || EMPTY).map((post) => ({
            value: String(post.id),
            label: decodeEntities(post.title.rendered),
          })),
    [isLoading, results],
  );

  const titles = new Map(
    (selected || EMPTY).map((post) => [post.id, decodeEntities(post.title.rendered)]),
  );

  return (
    <InspectorControls>
      <PanelBody title={/* translators: [admin] */ __('Selected posts', 'amnesty')}>
        {canAdd && (
          <ComboboxControl
            __next40pxDefaultSize
            __nextHasNoMarginBottom
            label={/* translators: [admin] */ __('Add a post', 'amnesty')}
            help={
              /* translators: [admin] */ __(
                'When posts are selected, only these posts are shown, in this order, and the other query settings are ignored.',
                'amnesty',
              )
            }
            value={null}
            className="amnesty-post-picker"
            isLoading={isLoading}
            options={options}
            onFilterValueChange={filterPosts}
            onChange={(id) => {
              filterPosts('');

              if (options.some((option) => option.value === id)) {
                update([...include, Number(id)]);
              }
            }}
          />
        )}
        <Flex direction="column" gap={3} style={{ marginTop: '16px' }}>
          {include.map((id, index) => {
            const title = titles.get(id) || `#${id}`;
            const actions = [
              {
                icon: 'arrow-up-alt2',
                // translators: [admin] %s: post title
                label: sprintf(__('Move %s up', 'amnesty'), title),
                disabled: index === 0,
                ids: () => move(include, index, index - 1),
              },
              {
                icon: 'arrow-down-alt2',
                // translators: [admin] %s: post title
                label: sprintf(__('Move %s down', 'amnesty'), title),
                disabled: index === include.length - 1,
                ids: () => move(include, index, index + 1),
              },
              {
                icon: 'no-alt',
                // translators: [admin] %s: post title
                label: sprintf(__('Remove %s', 'amnesty'), title),
                ids: () => include.filter((item) => item !== id),
              },
            ];

            return (
              <Flex key={id}>
                <FlexBlock>{title}</FlexBlock>
                {actions.map((action) => (
                  <Button
                    key={action.icon}
                    size="small"
                    icon={action.icon}
                    label={action.label}
                    disabled={action.disabled}
                    onClick={() => update(action.ids())}
                  />
                ))}
              </Flex>
            );
          })}
        </Flex>
      </PanelBody>
    </InspectorControls>
  );
};

const previewQuery = (query) => {
  if (query.inherit || !query.include?.length) {
    return omit(query, ['include']);
  }

  const { postType, include } = query;
  return { postType, include, orderby: 'include', perPage: include.length };
};

/**
 * Query Loop edit with the post picker. Picks are dropped in the same change
 * as a post type change, so undo restores both.
 */
const QueryEdit = ({ BlockEdit, ...props }) => {
  const { attributes, isSelected, setAttributes: set } = props;

  const setAttributes = useCallback(
    (next) =>
      set((prev) => {
        const value = typeof next === 'function' ? next(prev) : next;
        const postType = value.query?.postType;

        return postType && postType !== prev.query.postType
          ? { ...value, query: omit(value.query, ['include']) }
          : value;
      }),
    [set],
  );

  return (
    <>
      <BlockEdit {...props} setAttributes={setAttributes} />
      {isSelected && !attributes.query?.inherit && <PostPicker {...props} />}
    </>
  );
};

const withQueryPostPicker = createHigherOrderComponent(
  (BlockEdit) =>
    function QueryWithPostPicker(props) {
      const { name, context } = props;

      if (name === 'core/post-template' && context.query?.include) {
        return (
          <BlockEdit {...props} context={{ ...context, query: previewQuery(context.query) }} />
        );
      }

      if (name === 'core/query') {
        return <QueryEdit BlockEdit={BlockEdit} {...props} />;
      }

      return <BlockEdit {...props} />;
    },
  'withQueryPostPicker',
);

addFilter('editor.BlockEdit', 'amnesty-core/query-post-picker', withQueryPostPicker);
