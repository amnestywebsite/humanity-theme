<?php

// provided by ../render.php
$content           ??= '';
$attrs             ??= [];
$image_id          ??= 0;
$video_output      ??= '';
$media_meta_output ??= '';
// /provided by ../render.php

$trimmed_content = remove_empty_p( trim( $content ) );

$classname = [ 'wp-block-amnesty-core-hero' ];

if ( $attrs['align'] ) {
	$classname[] = 'is-aligned-' . $attrs['align'];
}

$classname[] = 'has-' . ( $attrs['background'] ?: 'dark' ) . '-background';

if ( 'video' === $attrs['type'] ) {
	$classname[] = 'has-video';
}

if ( $trimmed_content ) {
	$classname[] = 'has-inner-blocks';
}

$classname = classnames( $attrs['className'], $classname );

$background_image = wp_get_attachment_image_url( $image_id, 'hero-md' );

?>

<section class="<?php echo esc_attr( $classname ); ?>">
	<?php if ( $background_image ) : ?>
		<img class="hero-backgroundImage aiic-ignore" src="<?php echo esc_url( $background_image ); ?>" alt="">
	<?php endif; ?>
	<?php echo wp_kses_post( $video_output ); ?>
	<div class="hero-contentWrapper">
	<?php if ( $attrs['title'] ) : ?>
		<h1 class="hero-title">
			<span><?php echo wp_kses_post( $attrs['title'] ); ?></span>
		</h1>
	<?php endif; ?>
	<?php if ( $attrs['content'] ) : ?>
		<p class="hero-content"><?php echo wp_kses_post( $attrs['content'] ); ?></p>
	<?php endif; ?>
	<?php if ( $attrs['ctaText'] || $attrs['ctaLink'] ) : ?>
		<div class="hero-cta">
			<div class="btn btn--large">
				<a href="<?php echo esc_url( $attrs['ctaLink'] ); ?>"><?php echo wp_kses_post( $attrs['ctaText'] ); ?></a>
			</div>
		</div>
	<?php endif; ?>
	</div>

<?php if ( $trimmed_content ) : ?>
	<div class="hero-innerBlocks">
		<?php echo wp_kses_post( $trimmed_content ); ?>
	</div>
<?php endif; ?>

	<?php echo wp_kses_post( $media_meta_output ); ?>
</section>
