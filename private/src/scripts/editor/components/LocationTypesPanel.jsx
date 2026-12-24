const { InspectorControls } = wp.blockEditor;
const { CheckboxControl, PanelBody } = wp.components;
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
 * Whether a location term has one of the given types
 *
 * Locations without a type are countries, and an empty list allows every type.
 *
 * @param {Object} term the location term, with its type
 * @param {Array} types the allowed location types
 *
 * @returns {boolean}
 */
export const hasLocationType = (term, types) =>
  !types.length || types.includes(term.type || 'default');

/**
 * Inspector panel for limiting a block to certain location types
 *
 * @param {Object} props the component props
 * @param {string} props.title the panel title
 * @param {string} props.help the help text
 * @param {Array} props.types the selected location types
 * @param {Function} props.onChange called with the new list of location types
 *
 * @returns {JSX.Element}
 */
export default function LocationTypesPanel({ title, help, types, onChange }) {
  const toggleType = (type, checked) =>
    onChange(checked ? [...types, type] : types.filter((t) => t !== type));

  return (
    <InspectorControls>
      <PanelBody title={title}>
        <p>{help}</p>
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
  );
}
