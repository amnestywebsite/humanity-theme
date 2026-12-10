<?php
/**
 * Title: Custom Post List
 * Description: A list of items with a label and a title, each linking anywhere.
 * Slug: amnesty/custom-post-list
 * Keywords: list, links, custom, posts
 * Categories: humanity-lists
 */

?>

<!-- wp:group {"className":"linkList"} -->
<div class="wp-block-group linkList">
<?php for ( $item = 0; $item < 3; $item++ ) : ?>
	<!-- wp:group {"tagName":"article","className":"linkList-item"} -->
	<article class="wp-block-group linkList-item"><!-- wp:paragraph {"className":"linkList-itemMeta"} -->
	<p class="linkList-itemMeta"><a href="#">(Insert Label)</a></p>
	<!-- /wp:paragraph -->

	<!-- wp:heading {"level":3,"className":"linkList-itemTitle"} -->
	<h3 class="wp-block-heading linkList-itemTitle"><a href="#">(Insert Title)</a></h3>
	<!-- /wp:heading --></article>
	<!-- /wp:group -->
<?php endfor; ?>
</div>
<!-- /wp:group -->
