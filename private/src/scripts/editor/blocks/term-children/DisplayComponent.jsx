import LocationTypesPanel, { hasLocationType } from '../../components/LocationTypesPanel.jsx';

const { store: coreStore } = wp.coreData;
const { useBlockProps } = wp.blockEditor;
const { useSelect } = wp.data;
const { __ } = wp.i18n;

/**
 * Edit component for the Term Children block
 *
 * @param {Object} props the block props
 *
 * @returns {JSX.Element}
 */
export default function DisplayComponent({ attributes, context, setAttributes }) {
  const { types } = attributes;
  const { termId, taxonomy, termQuery } = context;
  const hideEmpty = !!termQuery?.hideEmpty;
  const blockProps = useBlockProps({ className: 'children' });
  const isLocation = taxonomy === window.aiSettings?.locationSlug;

  const children = useSelect(
    (select) => {
      if (!termId || !taxonomy) {
        return null;
      }

      return select(coreStore).getEntityRecords('taxonomy', taxonomy, {
        parent: termId,
        hide_empty: hideEmpty,
        orderby: 'name',
        order: 'asc',
        per_page: -1,
        _fields: 'id,name,link,type',
      });
    },
    [termId, taxonomy, hideEmpty],
  );

  const visible = (children || []).filter((term) => !isLocation || hasLocationType(term, types));

  return (
    <>
      {isLocation && (
        <LocationTypesPanel
          // translators: [admin]
          title={__('Child terms', 'amnesty')}
          // translators: [admin]
          help={__(
            'Only show children of these location types. Leave empty to show all.',
            'amnesty',
          )}
          types={types}
          onChange={(value) => setAttributes({ types: value })}
        />
      )}
      <ul {...blockProps}>
        {visible.map((term) => (
          <li key={term.id}>
            <a href={term.link} onClick={(event) => event.preventDefault()}>
              {term.name}
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
