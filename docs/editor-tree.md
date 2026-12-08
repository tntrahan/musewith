# The element tree (F5a)

`parseTree` in `src/render/tree.ts` reads a library source into nodes. `printTree` prints it back byte for byte. This page shows the tree of three real templates, so F5b and F5c work from what the parser really sees. Regenerate it when these templates change.

Each line: tag, first class, address path (`-` when the element gets none), and the lock, if any. A `text-box` holds words or macros directly, so it moves as one and its insides are not listed. `{{#if}}` blocks and `{{slot:...}}` markers show where they sit.

Across the whole library (`src/test/tree.test.ts` prints it): 680 free elements, 592 text boxes, 18 Jcink pieces, 4 scripts, and no `{{#if}}` that crosses elements.

Scripts find elements by the selectors in `library/hooks.json`. An element matching a hook with a root moves only inside the nearest home ancestor matching that root. `src/test/hooks.test.ts` fails when a script uses a selector the list does not cover (`npx tsx scripts/hook-inventory.ts` lists them).

## Arched window header, wrapper (`header.arch/wrapper`)

```
header.mhh  0
  div.mhh-plate  0.0
    {{slot:plate}}
  {{slot:sidestart}}
  {{slot:sideend}}
```

## Foundation post row (`postRow.foundation/post_row`)

```
div.foundation-post  0
  a  -  [jcink]
  header.post-header  0.1
    div.post-header-left  0.1.0
      {{slot:head}}
    div.post-header-right  0.1.1
      div.post-date  0.1.1.0
        a  0.1.1.0.0  [text-box]
  div.post-body  0.2
    aside.post-miniprofile  0.2.0  [text-box]
    div.post-content-wrapper  0.2.1
      div.post-content  0.2.1.0
        div  -  [jcink]
          div.postcolor  -  [jcink]
  footer.post-footer  0.3
    div.post-actions  0.3.0
      {{slot:foot}}
span.mw-orn  1
```

## Single page profile (`profile.single/profile`)

```
div.mwpf  0
  header.mwpf-head  0.0
    {{slot:picture}}
    div.mwpf-id  0.0.0
      {{slot:id}}
      {{slot:tags}}
  div.mwpf-body  0.1
    {{slot:body}}
```
