const { Fill } = wp.components;
const { useSelect } = wp.data;
const { PostFeaturedImage, PostFeaturedImageCheck, store: editorStore } = wp.editor;

const requiredComponents = [
  'Byline',
  'Excerpt',
  'FeaturedImageMeta',
  'FeatureOnTermArchive',
  'PublishedDate',
  'RelatedContent',
  'ShareButtons',
  'Spacer',
  'UpdatedDate',
];

export default function PostFills() {
  const postType = useSelect((selector) => selector(editorStore).getCurrentPostType(), []);

  if (postType !== 'post') {
    return null;
  }

  const Components = {};
  requiredComponents.forEach((name) => {
    Components[name] = () => null;

    if (window?.Amnesty?.DataHandling.Components[name]) {
      Components[name] = window?.Amnesty?.DataHandling.Components[name];
    }
  });

  return (
    <>
      <Fill name="amnesty/metadata/group/header">
        {(props) => (
          <>
            <Components.Byline {...props} />
            <Components.Spacer />
            <Components.PublishedDate {...props} />
            <Components.UpdatedDate {...props} />
            <Components.Spacer />
            <Components.ShareButtons {...props} />
          </>
        )}
      </Fill>
      <Fill name="amnesty/metadata/group/features">
        {(props) => (
          <>
            <PostFeaturedImageCheck>
              <PostFeaturedImage />
            </PostFeaturedImageCheck>
            <Components.Spacer height="20px" />
            <Components.FeaturedImageMeta {...props} />
            <Components.Spacer />
            <Components.RelatedContent {...props} />
          </>
        )}
      </Fill>
      <Fill name="amnesty/metadata/group/curation">
        {(props) => (
          <>
            <Components.Excerpt {...props} />
            <Components.FeatureOnTermArchive {...props} />
          </>
        )}
      </Fill>
    </>
  );
}
