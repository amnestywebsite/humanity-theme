import DisplayComponent from './DisplayComponent.jsx';
import metadata from './block.json';

const { registerBlockType } = wp.blocks;
const { __ } = wp.i18n;

registerBlockType(metadata.name, {
  ...metadata,
  // translators: [admin]
  title: __('Term Children', 'amnesty'),
  // translators: [admin]
  description: __('List the child terms of the current term.', 'amnesty'),
  icon: 'list-view',
  edit: DisplayComponent,
  save: () => null,
});
