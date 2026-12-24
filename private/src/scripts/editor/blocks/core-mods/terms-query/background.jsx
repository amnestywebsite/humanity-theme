import classnames from 'classnames';

import { greyClassName, hasClass, listClassName, splitClasses } from './classes';

const { addFilter } = wp.hooks;
const { createHigherOrderComponent } = wp.compose;
const { InspectorControls } = wp.blockEditor;
const { PanelBody, SelectControl } = wp.components;
const { __ } = wp.i18n;

/**
 * Add a background colour setting to the Terms List variation of the Terms Query block
 */
const withTermsListBackground = createHigherOrderComponent(
  (BlockEdit) =>
    function TermsListBackground(props) {
      const { name, attributes, setAttributes } = props;

      if (name !== 'core/terms-query' || !hasClass(attributes.className, listClassName)) {
        return <BlockEdit {...props} />;
      }

      const classes = splitClasses(attributes.className);
      const others = classes.filter((item) => item !== greyClassName);

      return (
        <>
          <BlockEdit {...props} />
          <InspectorControls>
            <PanelBody title={/* translators: [admin] */ __('Display options', 'amnesty')}>
              <SelectControl
                __next40pxDefaultSize
                __nextHasNoMarginBottom
                // translators: [admin]
                label={__('Background colour', 'amnesty')}
                options={[
                  // translators: [admin]
                  { label: __('Grey', 'amnesty'), value: 'grey' },
                  // translators: [admin]
                  { label: __('White', 'amnesty'), value: 'white' },
                ]}
                value={classes.includes(greyClassName) ? 'grey' : 'white'}
                onChange={(value) =>
                  setAttributes({
                    className: classnames(others, { [greyClassName]: value === 'grey' }),
                  })
                }
              />
            </PanelBody>
          </InspectorControls>
        </>
      );
    },
  'withTermsListBackground',
);

addFilter('editor.BlockEdit', 'amnesty-core/terms-list-background', withTermsListBackground);
