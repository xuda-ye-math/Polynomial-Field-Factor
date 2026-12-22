# Building the project pages

The English and Chinese homepages and the proof reader are static files. GitHub Pages serves the repository root on the main branch.

To rebuild, use Node.js 22 and a TeX installation with latexmk and pdfLaTeX. From the repository root run

```sh
(cd Paper && latexmk -pdf -halt-on-error main.tex)
npm ci --prefix site --ignore-scripts
npm run build --prefix site
```

The generator reads the paper's auxiliary labels and the PP comments in the TeX source to link statements to pages in the PDF. It checks the reading order, Markdown references, formulas and proof links. Unnumbered definitions link to the start of their paper section.

Edit the templates in this directory and the styles and scripts in [assets](../assets). The build writes both homepages, [the proof reader](../Pseudo-Proofs/dependencies.html), and the local KaTeX files. The reader typesets each module when opened. Open the generated HTML directly or serve the public files with a static web server.
