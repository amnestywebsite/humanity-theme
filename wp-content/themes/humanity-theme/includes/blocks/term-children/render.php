<?php

declare( strict_types = 1 );

if ( ! function_exists( 'amnesty_render_term_children_block' ) ) {
	/**
	 * Render a list of the direct children of the current term
	 *
	 * On the location taxonomy, the children can be limited to certain location types.
	 *
	 * @package Amnesty\Blocks
	 *
	 * @param array    $attributes Block attributes.
	 * @param string   $content    Block default content.
	 * @param WP_Block $block      Block instance.
	 *
	 * @return string
	 */
	function amnesty_render_term_children_block( array $attributes, string $content, WP_Block $block ): string {
		if ( ! isset( $block->context['termId'], $block->context['taxonomy'] ) ) {
			return '';
		}

		$terms = get_terms(
			[
				'taxonomy'   => $block->context['taxonomy'],
				'parent'     => absint( $block->context['termId'] ),
				'hide_empty' => ! empty( $block->context['termQuery']['hideEmpty'] ),
			]
		);

		if ( is_wp_error( $terms ) ) {
			return '';
		}

		$types = $attributes['types'];

		if ( $types && amnesty_get_taxonomy_slug( 'location' ) === $block->context['taxonomy'] ) {
			$terms = array_filter( $terms, fn ( WP_Term $term ): bool => in_array( amnesty_get_location_type( $term ), $types, true ) );
		}

		$items = '';

		foreach ( $terms as $term ) {
			$link = amnesty_term_link( $term );

			if ( is_string( $link ) && $link ) {
				$items .= sprintf( '<li><a href="%s">%s</a></li>', esc_url( $link ), esc_html( $term->name ) );
			}
		}

		if ( ! $items ) {
			return '';
		}

		return sprintf( '<ul %s>%s</ul>', get_block_wrapper_attributes( [ 'class' => 'children' ] ), $items );
	}
}
