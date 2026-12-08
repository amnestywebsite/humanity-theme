const { getBlockTypes, unregisterBlockType } = wp.blocks;
const { select } = wp.data;

const allowedBlocks = [
  'core/button',
  'core/buttons',
  'core/column',
  'core/columns',
  'core/group',
  'core/heading',
  'core/paragraph',
  'core/post-featured-image',
  'core/post-template',
  'core/post-terms',
  'core/post-title',
  'core/query',
  'amnesty-core/action-block',
  'amnesty-core/block-list',
  'amnesty-core/block-section',
];

wp.domReady(() => {
  const postType = select('core/editor').getEditedPostAttribute('type');
  if (postType !== 'pop-in') {
    return;
  }

  getBlockTypes().forEach((type) => {
    if (!allowedBlocks.includes(type.name)) {
      unregisterBlockType(type.name);
    }
  });
});
