Add original live and behind-the-scenes photos to this folder, then run
`npm run photos:optimize` before building the site.

The optimizer keeps these originals unchanged and creates web-sized versions in
`optimized/`. The gallery loads those versions. JPEG and PNG files are resized
to a maximum dimension of 2400 px; WebP and AVIF files are copied as-is.
Descriptive filenames are used for the gallery's alt text.
