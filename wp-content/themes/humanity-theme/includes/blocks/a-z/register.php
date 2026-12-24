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
