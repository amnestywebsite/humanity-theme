<?php
/**
 * Title: Custom Post Grid
 * Description: A grid of items with an image, a label and a title, each linking anywhere.
 * Slug: amnesty/custom-post-grid
 * Keywords: grid, links, custom, posts
 * Categories: humanity-lists
 */

?>

<!-- wp:group {"className":"grid grid-3"} -->
<div class="wp-block-group grid grid-3">
<?php for ( $item = 0; $item < 3; $item++ ) : ?>
	<!-- wp:group {"tagName":"article","className":"grid-item"} -->
	<article class="wp-block-group grid-item"><!-- wp:image {"sizeSlug":"post-half@2x"} -->
	<figure class="wp-block-image size-post-half@2x"><img alt=""/></figure>
	<!-- /wp:image -->

	<!-- wp:group {"className":"grid-content"} -->
	<div class="wp-block-group grid-content"><!-- wp:paragraph {"className":"grid-itemMeta"} -->
		<p class="grid-itemMeta"><a href="#">(Insert Label)</a></p>
		<!-- /wp:paragraph -->

		<!-- wp:heading {"level":3,"className":"grid-itemTitle"} -->
		<h3 class="wp-block-heading grid-itemTitle"><a href="#">(Insert Title)</a></h3>
		<!-- /wp:heading --></div>
	<!-- /wp:group --></article>
	<!-- /wp:group -->
<?php endfor; ?>
</div>
<!-- /wp:group -->
