# Moving from Post List to Query Loop

The Post List block is being replaced by the core Query Loop block. Existing Post List blocks keep working and nothing is migrated automatically, but the block will be hidden from the inserter and removed in a future major version. This guide shows how to rebuild a Post List with the new blocks.

## The new blocks

- Post List and Post Grid are versions of the Query Loop block with the old list and grid look. Search for them by name in the inserter.
- Selected posts is a panel in the Query Loop sidebar where you pick posts by hand and set their order.
- Custom Post List and Custom Post Grid are patterns for items you type yourself. They are under Patterns > Lists.

## Rebuilding a Post List

Open the old block and note its settings. Add the new block next to it, and delete the old one once the new one looks right.

Pick the block that matches the old style: Post List for the list style, Post Grid for the grid style. Then set it up for the old type:

| Old Post List type | What to do in the new block |
| --- | --- |
| Category | In the Filters panel, add Taxonomies from its menu, then pick the same categories under Categories. |
| Taxonomy | In the Filters panel, add Taxonomies, then pick the same terms under that taxonomy. |
| Author | In the Filters panel, add Authors, then pick the same authors. |
| Object Selection | Open Selected posts, add the same posts and put them in the same order. |
| Custom | Use the Custom Post List or Custom Post Grid pattern instead, and type in the labels, titles and links. For the grid, pick the images again. |

The old "Number of posts to show" is Items per page in the Display panel. When posts are picked in Selected posts, the block shows exactly those posts and Items per page doesn't apply.

## Differences from the old block

Picked posts override everything else. While any posts are picked in Selected posts, the filters, offset, order and sticky settings are ignored. Remove all picked posts to go back to the normal query.

Selected posts only lists posts of the type set in the block's Post type setting. Object Selection could mix posts and pages in one list.

The old Category, Taxonomy and Author types always left out the post the block was placed on. Query Loop doesn't, so a category list on a post can include that post.

The "Use related categories where supported" setting has no equivalent. Pick the categories directly instead.

The Display Post Author and Display Post Date options have no replacement in the new blocks yet.

The Custom Post Grid always uses three columns, and extra items wrap onto a new row. The old block changed the grid layout to fit the number of items.

## For developers

On the front end, the Related Content block renders through Post List: it builds a Post List block in code instead of using the inserter, so hiding Post List doesn't affect it. Before Post List is removed, Related Content needs to render its grid itself, for example with the same `views/grid-item.php` template.
