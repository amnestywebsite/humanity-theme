<?php

declare( strict_types = 1 );

if ( ! function_exists( 'register_a_z_block' ) ) {
	/**
	 * Register the A-Z block for use in the Terms Query block
	 *
	 * @package Amnesty\Blocks
	 *
	 * @return void
	 */
	function register_a_z_block(): void {
		register_block_type(
			'amnesty-core/a-z',
			[
				'render_callback' => 'amnesty_render_a_z_block',
				'editor_script'   => 'amnesty-core-blocks-js',
				'uses_context'    => [ 'termQuery' ],
				'attributes'      => [
					'types' => [
						'type'    => 'array',
						'default' => [],
						'items'   => [
							'type' => 'string',
						],
					],
				],
			]
		);
	}
}

if ( ! function_exists( 'amnesty_get_rest_field_a_z' ) ) {
	/**
	 * Get the a_z term field: the letter and sort name the front end uses for a term
	 *
	 * @package Amnesty\Blocks
	 *
	 * @param array<string,mixed> $item the term's REST response data
	 *
	 * @return array<string,string>|null
	 */
	function amnesty_get_rest_field_a_z( array $item ): ?array {
		$term = get_term( absint( $item['id'] ?? 0 ) );

		if ( ! $term instanceof WP_Term ) {
			return null;
		}

		return [
			'letter' => amnesty_get_term_initial_letter( $term ),
			'sort'   => amnesty_get_term_sort_name( $term ),
		];
	}
}

if ( ! function_exists( 'amnesty_register_rest_field_a_z' ) ) {
	/**
	 * Register the a_z term field, for the A-Z block's editor preview
	 *
	 * Gives the letter and sort name the front end uses, so the preview
	 * groups and sorts terms the same way, whatever the site's locale.
	 *
	 * @package Amnesty\Blocks
	 *
	 * @return void
	 */
	function amnesty_register_rest_field_a_z(): void {
		register_rest_field(
			array_values( get_taxonomies( [ 'show_in_rest' => true ] ) ),
			'a_z',
			[ 'get_callback' => 'amnesty_get_rest_field_a_z' ]
		);
	}
}

add_action( 'rest_api_init', 'amnesty_register_rest_field_a_z' );
