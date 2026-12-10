# Moving from Regions and Term A-Z to Terms Query

The Regions block (shown as "Terms List") and the Term A-Z block are being replaced by the core Terms Query block. Existing blocks keep working and nothing is migrated automatically, but both blocks are hidden from the inserter and will be removed in a future major version. This guide shows how to rebuild them with the new blocks, using the Countries page as the example.

## The new blocks

Terms List and Terms A-Z are ready-made versions of Terms Query. They only show in the inserter on sites with the Countries (location) taxonomy enabled. On other sites, build them by hand: add a Terms Query block, then add an A-Z block inside it, or a Term Children block inside its Term Template. For the Regions look, add `wp-block-amnesty-core-regions` under Additional CSS class(es).

- Terms List has the old Regions look: a heading, then a list of terms with their child terms. Search for it by name in the inserter, where its description reads "A list of terms, each with its child terms underneath."
- Terms A-Z has the old A-Z look: a button for each letter, and the terms for the selected letter. Once added, it shows as Terms Query in List View.
- Selected terms is a control in the Terms Query sidebar where you pick terms by hand. They show in the order you pick them.
- Term Children goes inside a Term Template and lists the child terms of each term. On the Countries taxonomy, its Child terms panel limits the children to certain location types.
- A-Z goes inside Terms Query and groups the terms by first letter. On the Countries taxonomy, its Location types panel limits the terms to certain location types.

Max terms in the Terms Query sidebar caps how many terms show, picked ones included. Set it to 0 for no limit.

For each old block, open it and note its settings. Add the new block next to it, set it up as below, and delete the old one once the new one looks right on the front end. In List View, the old Regions block is the Terms List that can't be expanded. The new one holds a Heading and a Term Template.

## Rebuilding a Regions block

Select the Terms List block. If the old block used a taxonomy other than Countries, pick it first under Taxonomy in the Settings panel. Then, under Selected terms, add the top-level terms the old block showed, in the order you want them on the page. Max terms is 10 here, so set it to 0 if you pick more than 10.

The old block showed every top-level term by name, or only the regions if Show only Regions/Subregions was on. On the Countries page that's Africa, Americas, Asia and the Pacific, Europe and Central Asia, Middle East and North Africa. If you pick none, Terms List shows top-level terms by name, which on the Countries taxonomy includes terms that aren't regions.

Match the other settings like this:

| Old Regions setting | What to do in the new block |
| --- | --- |
| Title | Edit the heading text. |
| Title alignment | Select the heading and use Align text in its toolbar. The new heading is centred. The old block's default was the start of the line (left, or right on right-to-left sites). |
| Background Colour | The new block has the grey background. For white, open Advanced and remove only `has-very-light-gray-background-color` from Additional CSS class(es). Keep `wp-block-amnesty-core-regions`, or the block loses the Regions styles. |
| Max depth | Term Children always shows one level of child terms. For 0, delete the Term Children block from the Term Template. For 1, there's nothing to change. Above 1 has no equivalent, unless Show only Regions/Subregions was on: then the old block also showed one level, as on the Countries page. |
| Show only Regions/Subregions | Select the Term Children block and open the Child terms panel (only on the Countries taxonomy). If the old setting was on, leave Regions and Subregions ticked (the default). If it was off, untick them so every child term shows. |

## Rebuilding a Term A-Z block

Terms A-Z is set up for the Countries page already: all terms of the Countries taxonomy, with only Countries ticked in the A-Z block's Location types panel. Keep Max terms at 0, because a higher number limits the terms before the location type filter runs, so fewer can show than the number set. Keep Show nested terms on too: countries sit under regions and subregions, so with it off most of them are missing. When building it by hand, set both.

Match the old settings like this:

| Old Term A-Z setting | What to do in the new block |
| --- | --- |
| Title | Edit the heading text. |
| Title alignment | Select the heading and use Align text in its toolbar. |
| Choose taxonomy to display | Pick it under Taxonomy in the Settings panel. |

In the editor, letters such as Ł or Ø can be grouped under a different letter than on the front end, so check the result on the front end.
