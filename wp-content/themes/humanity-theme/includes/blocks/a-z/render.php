<?php

declare( strict_types = 1 );

if ( ! function_exists( 'amnesty_a_z_block_query_args' ) ) {
	/**
	 * Convert the Terms Query block's query to get_terms() arguments, the same as the Term Template block
	 *
	 * @package Amnesty\Blocks
	 *
	 * @param array<string,mixed> $query the Terms Query block's query
	 *
	 * @return array<string,mixed>
	 */
	function amnesty_a_z_block_query_args( array $query ): array {
		$args = [
			'taxonomy'   => $query['taxonomy'],
			'number'     => $query['perPage'],
			'orderby'    => $query['orderBy'],
			'order'      => $query['order'],
			'hide_empty' => $query['hideEmpty'],
		];

		if ( ! empty( $query['inherit'] ) && ( is_tax() || is_category() || is_tag() ) ) {
			$queried = get_queried_object();

			$args['taxonomy'] = $queried->taxonomy;

			if ( is_taxonomy_hierarchical( $queried->taxonomy ) ) {
				$args[ empty( $query['showNested'] ) ? 'parent' : 'child_of' ] = $queried->term_id;
			}
		} elseif ( ! empty( $query['include'] ) ) {
			$args['include'] = array_map( 'absint', $query['include'] );
		} elseif ( is_taxonomy_hierarchical( $args['taxonomy'] ) && empty( $query['showNested'] ) ) {
			$args['parent'] = 0;
		}

		return $args;
	}
}

if ( ! function_exists( 'amnesty_render_a_z_block' ) ) {
	/**
	 * Render the A-Z block - the parent Terms Query block's terms, grouped by first letter
	 *
	 * The first inner Term Template block is rendered once for each letter, with only that letter's terms.
	 *
	 * @package Amnesty\Blocks
	 *
	 * @param array    $attributes Block attributes.
	 * @param string   $content    Block default content.
	 * @param WP_Block $block      Block instance.
	 *
	 * @return string
	 */
	function amnesty_render_a_z_block( array $attributes, string $content, WP_Block $block ): string {
		$template = current( wp_list_filter( $block->parsed_block['innerBlocks'], [ 'blockName' => 'core/term-template' ] ) );

		if ( empty( $block->context['termQuery'] ) || ! $template ) {
			return '';
		}

		$args  = amnesty_a_z_block_query_args( $block->context['termQuery'] );
		$terms = get_terms( $args );

		if ( is_wp_error( $terms ) ) {
			return '';
		}

		$terms = amnesty_filter_terms_by_location_type( $terms, $args['taxonomy'], $attributes['types'] );

		usort( $terms, fn ( WP_Term $a, WP_Term $b ): int => remove_accents( $a->name ) <=> remove_accents( $b->name ) );

		$groups = group_terms_by_initial_ascii_letter( $terms );

		if ( ! $groups ) {
			return '';
		}

		$first   = (string) array_key_first( $groups );
		$buttons = '';
		$lists   = '';

		foreach ( $groups as $letter => $letter_terms ) {
			$letter   = (string) $letter;
			$is_first = $first === $letter;

			$context = $block->available_context;

			$context['termQuery'] = array_merge(
				$block->context['termQuery'],
				[
					'taxonomy' => $args['taxonomy'],
					'include'  => wp_list_pluck( $letter_terms, 'term_id' ),
					'perPage'  => 0,
					'inherit'  => false,
				]
			);

			$list = new WP_HTML_Tag_Processor( ( new WP_Block( $template, $context ) )->render() );

			if ( $list->next_tag( 'ul' ) ) {
				$list->add_class( 'listItems' );
				$list->set_attribute( 'data-key', $letter );
				$list->set_attribute( 'style', sprintf( '%s;display:%s', $list->get_attribute( 'style' ) ?? '', $is_first ? 'flex' : 'none' ) );
			}

			$lists .= $list->get_updated_html();

			$buttons .= sprintf( '<button class="%s">%s</button>', $is_first ? 'is-active' : '', esc_html( $letter ) );
		}

		return sprintf(
			'<div %s><div class="navigation">%s</div><div class="listContainer"><div class="activeLetter">%s</div>%s</div></div>',
			get_block_wrapper_attributes(),
			$buttons,
			esc_html( $first ),
			$lists
		);
	}
}
