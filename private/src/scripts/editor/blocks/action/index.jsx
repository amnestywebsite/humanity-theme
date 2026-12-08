import DisplayComponent from './DisplayComponent.jsx';
import deprecated from './deprecated.jsx';

const { registerBlockType } = wp.blocks;
const { __ } = wp.i18n;

const blockAttributes = {
  style: {
    type: 'string',
  },
  centred: {
    type: 'boolean',
  },
  label: {
    type: 'string',
  },
  content: {
    type: 'string',
  },
  imageID: {
    type: 'integer',
  },
  imageURL: {
    type: 'string',
  },
  imageAlt: {
    type: 'string',
  },
  link: {
    type: 'string',
  },
  linkText: {
    type: 'string',
  },
  largeImageURL: {
    type: 'string',
  },
};

registerBlockType('amnesty-core/action-block', {
  // translators: [admin]
  title: __('Action', 'amnesty'),
  // translators: [admin]
  description: __('Add an Action block', 'amnesty'),
  icon: 'megaphone',
  category: 'amnesty-core',
  supports: {
    className: false,
    align: true,
  },
  attributes: blockAttributes,

  deprecated,
  edit: DisplayComponent,
  save: () => null,
});
