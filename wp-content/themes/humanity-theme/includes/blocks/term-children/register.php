<?php

declare( strict_types = 1 );

if ( ! function_exists( 'register_term_children_block' ) ) {
	/**
	 * Register the Term Children block for use in the Term Template block
	 *
	 * @package Amnesty\Blocks
	 *
	 * @return void
	 */
	function register_term_children_block(): void {
		register_block_type(
			'amnesty-core/term-children',
			[
				'render_callback' => 'amnesty_render_term_children_block',
				'editor_script'   => 'amnesty-core-blocks-js',
				'uses_context'    => [ 'termId', 'taxonomy', 'termQuery' ],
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
