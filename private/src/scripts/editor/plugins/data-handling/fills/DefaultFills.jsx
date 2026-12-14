const { Fill } = wp.components;
const { useSelect } = wp.data;
const { store: editorStore } = wp.editor;
const { applyFilters } = wp.hooks;

const requiredComponents = ['Sidebar', 'Taxonomies'];

export default function DefaultFills() {
  const postType = useSelect((selector) => selector(editorStore).getCurrentPostType(), []);
  const allowedTypes = new Set(applyFilters('amnesty.metadata.allowedPostTypes', ['page', 'post']));

  if (!allowedTypes.has(postType)) {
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
      <Fill name="amnesty/metadata/group/features">
        {(props) => (
          <>
            <Components.Sidebar {...props} />
          </>
        )}
      </Fill>
      <Fill name="amnesty/metadata/group/curation">
        {(props) => (
          <>
            <Components.Taxonomies {...props} />
          </>
        )}
      </Fill>
    </>
  );
}
