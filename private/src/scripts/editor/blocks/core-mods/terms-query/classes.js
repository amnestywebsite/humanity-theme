export const listClassName = 'wp-block-amnesty-core-regions';
export const greyClassName = 'has-very-light-gray-background-color';
export const azClassName = 'wp-block-amnesty-core-terms-a-z';

/**
 * Split a block's CSS classes into a list
 *
 * @param {string} className the CSS classes
 *
 * @returns {Array<string>}
 */
export const splitClasses = (className) => (className || '').split(/\s+/).filter(Boolean);

/**
 * Whether a block's CSS classes include a class
 *
 * @param {string} className the CSS classes
 * @param {string} name the class to look for
 *
 * @returns {boolean}
 */
export const hasClass = (className, name) => splitClasses(className).includes(name);
