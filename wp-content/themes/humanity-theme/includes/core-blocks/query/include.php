<?php

declare( strict_types = 1 );

add_filter( 'query_loop_block_query_vars', 'amnesty_query_loop_include_posts', 10, 3 );

if ( ! function_exists( 'amnesty_query_loop_include_posts' ) ) {
	/**
	 * Show only the posts picked in the editor, in the picked order,
	 * ignoring the block's other query settings
	 *
	 * @param array<string,mixed> $query the query vars
	 * @param WP_Block            $block the Query Loop block instance
	 * @param int|string          $page  the current page of the Query Loop
	 *
	 * @return array<string,mixed>
	 */
	function amnesty_query_loop_include_posts( array $query, WP_Block $block, $page ): array {
		$include = array_filter( wp_parse_id_list( $block->context['query']['include'] ?? [] ) );

		if ( ! $include ) {
			return $query;
		}

		$ignored = [ 'author', 'author__in', 'order', 'post__not_in', 'post_parent__in', 's', 'tax_query' ];

		return array_merge(
			array_diff_key( $query, array_flip( $ignored ) ),
			[
				'post__in'            => $include,
				'orderby'             => 'post__in',
				'posts_per_page'      => count( $include ),
				'offset'              => count( $include ) * ( max( 1, absint( $page ) ) - 1 ),
				'ignore_sticky_posts' => true,
			]
		);
	}
}
