const { omit } = lodash;
const { __, sprintf } = wp.i18n;
const { addFilter } = wp.hooks;
const { createHigherOrderComponent, useDebounce } = wp.compose;
const { useCallback, useState } = wp.element;
const { useSelect } = wp.data;
const { store: coreStore } = wp.coreData;
const { InspectorControls } = wp.blockEditor;
const { Button, ComboboxControl, Flex, FlexBlock, PanelBody } = wp.components;
const { decodeEntities } = wp.htmlEntities;

const MAX_POSTS = 100;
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
  const [search, setSearch] = useState('');
  const onSearch = useDebounce(setSearch, 300);
  const include = query.include || EMPTY;

  const update = (ids) =>
    setAttributes({ query: ids.length ? { ...query, include: ids } : omit(query, ['include']) });

  const { results, selected } = useSelect(
    (select) => {
      const { getEntityRecords } = select(coreStore);
      const fields = { _fields: 'id,title' };

      return {
        results: search
          ? getEntityRecords('postType', query.postType, {
              ...fields,
              search,
              search_columns: ['post_title'],
              per_page: 20,
            })
          : EMPTY,
        selected: include.length
          ? getEntityRecords('postType', query.postType, {
              ...fields,
              include: [...include].sort((a, b) => a - b),
              per_page: MAX_POSTS,
            })
          : EMPTY,
      };
    },
    [search, include, query.postType],
  );

  const titles = new Map(
    (selected || EMPTY).map((post) => [post.id, decodeEntities(post.title.rendered)]),
  );

  return (
    <InspectorControls>
      <PanelBody title={/* translators: [admin] */ __('Selected posts', 'amnesty')}>
        {include.length < MAX_POSTS && (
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
            options={(results || EMPTY)
              .filter((post) => !include.includes(post.id))
              .map((post) => ({
                value: String(post.id),
                label: decodeEntities(post.title.rendered),
              }))}
            onFilterValueChange={onSearch}
            onChange={(id) => id && update([...include, Number(id)])}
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
