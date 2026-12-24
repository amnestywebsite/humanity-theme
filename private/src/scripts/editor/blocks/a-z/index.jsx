import DisplayComponent from './DisplayComponent.jsx';
import metadata from './block.json';

const { InnerBlocks } = wp.blockEditor;
const { registerBlockType } = wp.blocks;
const { __ } = wp.i18n;

registerBlockType(metadata.name, {
  ...metadata,
  // translators: [admin]
  title: __('A-Z', 'amnesty'),
  // translators: [admin]
  description: __('Group the terms by first letter, with a button for each letter.', 'amnesty'),
  icon: 'editor-textcolor',
  edit: DisplayComponent,
  save: () => <InnerBlocks.Content />,
});
