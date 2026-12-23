const { store: coreStore } = wp.coreData;
const { InspectorControls, useBlockProps } = wp.blockEditor;
const { CheckboxControl, PanelBody } = wp.components;
const { useSelect } = wp.data;
const { __ } = wp.i18n;

const locationTypes = [
  // translators: [admin]
  { value: 'region', label: __('Regions', 'amnesty') },
  // translators: [admin]
  { value: 'subregion', label: __('Subregions', 'amnesty') },
  // translators: [admin]
  { value: 'default', label: __('Countries', 'amnesty') },
  // translators: [admin]
  { value: 'report', label: __('Reports', 'amnesty') },
];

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

  const visible = (children || []).filter(
    (term) => !isLocation || !types.length || types.includes(term.type || 'default'),
  );

  const toggleType = (type, checked) =>
    setAttributes({ types: checked ? [...types, type] : types.filter((t) => t !== type) });

  return (
    <>
      {isLocation && (
        <InspectorControls>
          {/* translators: [admin] */}
          <PanelBody title={__('Child terms', 'amnesty')}>
            <p>
              {/* translators: [admin] */}
              {__(
                'Only show children of these location types. Leave empty to show all.',
                'amnesty',
              )}
            </p>
            {locationTypes.map(({ value, label }) => (
              <CheckboxControl
                __nextHasNoMarginBottom
                key={value}
                label={label}
                checked={types.includes(value)}
                onChange={(checked) => toggleType(value, checked)}
              />
            ))}
          </PanelBody>
        </InspectorControls>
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
