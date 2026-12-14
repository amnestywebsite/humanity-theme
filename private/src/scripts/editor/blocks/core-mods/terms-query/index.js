import './background.jsx';
import { azClassName, greyClassName, hasClass, listClassName } from './classes';

const { registerBlockVariation } = wp.blocks;
const { __ } = wp.i18n;

const className = `${listClassName} ${greyClassName}`;
const taxonomy = window.aiSettings?.locationSlug;

if (taxonomy) {
  registerBlockVariation('core/terms-query', {
    name: 'amnesty/terms-list',
    // translators: [admin]
    title: __('Terms List', 'amnesty'),
    // translators: [admin]
    description: __('A list of terms, each with its child terms underneath.', 'amnesty'),
    category: 'amnesty-core',
    icon: 'list-view',
    scope: ['inserter'],
    attributes: {
      tagName: 'section',
      className,
      termQuery: {
        perPage: 10,
        taxonomy,
        order: 'asc',
        orderBy: 'name',
        include: [],
        hideEmpty: false,
        showNested: false,
        inherit: false,
      },
    },
    innerBlocks: [
      [
        'core/heading',
        // translators: [admin]
        { level: 2, textAlign: 'center', content: __('Explore by region', 'amnesty') },
      ],
      [
        'core/term-template',
        { className: 'listItems' },
        [
          ['core/term-name', { isLink: true }],
          ['amnesty-core/term-children', { types: ['region', 'subregion'] }],
        ],
      ],
    ],
    isActive: (attributes) => hasClass(attributes.className, listClassName),
  });

  registerBlockVariation('core/terms-query', {
    name: 'amnesty/terms-a-z',
    // translators: [admin]
    title: __('Terms A-Z', 'amnesty'),
    // translators: [admin]
    description: __('An A-Z of terms, with a button for each letter.', 'amnesty'),
    category: 'amnesty-core',
    icon: 'editor-textcolor',
    scope: ['inserter'],
    attributes: {
      tagName: 'section',
      className: azClassName,
      termQuery: {
        perPage: 0,
        taxonomy,
        order: 'asc',
        orderBy: 'name',
        include: [],
        hideEmpty: false,
        showNested: true,
        inherit: false,
      },
    },
    innerBlocks: [
      // translators: [admin]
      ['core/heading', { level: 2, content: __('A-Z of Countries and Regions', 'amnesty') }],
      ['amnesty-core/a-z', { types: ['default'] }],
    ],
    isActive: (attributes) => hasClass(attributes.className, azClassName),
  });
}
