import LocationTypesPanel, { hasLocationType } from '../../components/LocationTypesPanel.jsx';

const { store: coreStore } = wp.coreData;
const { BlockContextProvider, useBlockProps, useInnerBlocksProps } = wp.blockEditor;
const { useSelect } = wp.data;
const { useMemo, useState } = wp.element;
const { __ } = wp.i18n;

const template = [
  ['core/term-template', { className: 'listItems' }, [['core/term-name', { isLink: true }]]],
];

/**
 * Compare two strings by code point, the same as PHP's <=> operator
 *
 * @param {string} a the first string
 * @param {string} b the second string
 *
 * @returns {number}
 */
const compare = (a, b) => (a > b) - (a < b);

/**
 * Group terms by first letter, sorted with accents ignored, using the letters and sort names from the a_z REST field
 *
 * @param {Array} terms the terms
 *
 * @returns {Object}
 */
const groupTerms = (terms) => {
  const groups = {};

  [...terms]
    .sort((a, b) => compare(a.a_z.sort, b.a_z.sort))
    .forEach((term) => {
      const { letter } = term.a_z;
      groups[letter] = groups[letter] || [];
      groups[letter].push(term);
    });

  return Object.fromEntries(Object.entries(groups).sort(([a], [b]) => compare(a, b)));
};

/**
 * Edit component for the A-Z block
 *
 * @param {Object} props the block props
 *
 * @returns {JSX.Element}
 */
export default function DisplayComponent({ attributes, context, setAttributes }) {
  const { types } = attributes;
  const { termQuery } = context;
  const { taxonomy, perPage, order, orderBy, include, hideEmpty, showNested } = termQuery || {};
  const isLocation = taxonomy === window.aiSettings?.locationSlug;
  const isFiltered = isLocation && types.length > 0;
  const limit = perPage > 0 ? perPage : undefined;
  const [selected, setSelected] = useState('');

  const terms = useSelect(
    (select) => {
      if (!taxonomy) {
        return null;
      }

      const taxonomyObject = select(coreStore).getTaxonomy(taxonomy);

      if (!taxonomyObject) {
        return null;
      }

      const args = {
        per_page: (!isFiltered && limit) || -1,
        order,
        orderby: orderBy,
        _fields: 'id,name,type,a_z',
      };

      if (hideEmpty) {
        args.hide_empty = true;
      }

      if (include?.length) {
        args.include = include;
      } else if (taxonomyObject.hierarchical && !showNested) {
        args.parent = 0;
      }

      return select(coreStore).getEntityRecords('taxonomy', taxonomy, args);
    },
    [taxonomy, isFiltered, limit, order, orderBy, include, hideEmpty, showNested],
  );

  const groups = useMemo(
    () =>
      groupTerms(
        (terms || []).filter((term) => !isLocation || hasLocationType(term, types)).slice(0, limit),
      ),
    [terms, types, isLocation, limit],
  );
  const letters = Object.keys(groups);
  const active = groups[selected] ? selected : letters[0];

  const blockProps = useBlockProps();
  const { children, ...innerBlocksProps } = useInnerBlocksProps(
    { className: 'listContainer' },
    { template },
  );

  const letterContext = useMemo(
    () => ({
      termQuery: {
        ...termQuery,
        include: groups[active]?.map((term) => term.id) || [0],
        perPage: 0,
        inherit: false,
      },
    }),
    [termQuery, groups, active],
  );

  return (
    <>
      {isLocation && (
        <LocationTypesPanel
          // translators: [admin]
          title={__('Location types', 'amnesty')}
          // translators: [admin]
          help={__('Only list locations of these types. Leave empty to list all.', 'amnesty')}
          types={types}
          onChange={(value) => setAttributes({ types: value })}
        />
      )}
      <div {...blockProps}>
        <div className="navigation">
          {letters.map((letter) => (
            <button
              key={letter}
              type="button"
              className={letter === active ? 'is-active' : undefined}
              onClick={() => setSelected(letter)}
            >
              {letter}
            </button>
          ))}
        </div>
        <div {...innerBlocksProps}>
          <div className="activeLetter">{active}</div>
          <BlockContextProvider value={letterContext}>{children}</BlockContextProvider>
        </div>
      </div>
    </>
  );
}
