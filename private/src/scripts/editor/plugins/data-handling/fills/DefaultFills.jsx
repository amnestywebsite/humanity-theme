import Sidebar from '../components/Sidebar.jsx';
import Taxonomies from '../components/Taxonomies.jsx';

const { Fill } = wp.components;
const { useSelect } = wp.data;
const { store: editorStore } = wp.editor;
const { applyFilters } = wp.hooks;

export default function DefaultFills() {
  const postType = useSelect((selector) => selector(editorStore).getCurrentPostType(), []);
  const allowedTypes = new Set(applyFilters('amnesty.metadata.allowedPostTypes', ['page', 'post']));

  if (!allowedTypes.has(postType)) {
    return null;
  }

  return (
    <>
      <Fill name="amnesty/metadata/group/features">
        {(props) => (
          <>
            <Sidebar {...props} />
          </>
        )}
      </Fill>
      <Fill name="amnesty/metadata/group/curation">
        {(props) => (
          <>
            <Taxonomies {...props} />
          </>
        )}
      </Fill>
    </>
  );
}
