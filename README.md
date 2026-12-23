# photographer-portfolio

A one-page portfolio for the Visonix photography team. Built with [Next.js](https://nextjs.org).

With Node.js 20.9 or later installed:

    npm install
    npm run dev

Then open http://localhost:3000.

## Make it yours

1. **Name.** `Visonix` appears in `app/page.js` and `app/layout.js`.
2. **Photographs.** Put your files in `public/images/` and list them in `js/photos.js`. The comments there explain each field.
3. **Opening photographs.** Change the four images in `.strip` in `app/page.js`. `objectPosition` sets which part stays visible when a picture is cropped.
4. **About text.** The wording in `app/page.js` is sample copy.
5. **Sample notice.** Delete the "sample images" line under the gallery once your own work is in.

JPEGs about 2000px on the long side work well. A copy 1100px wide in `public/images/small/` makes the gallery load faster; leave out `small: true` if you don't have one.

## Publish

Push the repository to GitHub and import it at [vercel.com/new](https://vercel.com/new). Vercel recognises Next.js, so the default settings work.

## Credits

The sample landscapes were rendered by computer for this project. The sample photographs of people and animals are from [StockSnap](https://stocksnap.io) under CC0, by George Desipris, Matt Moloney, Jonas Svidras, Lex Aliviado, Joseph Young, Snapwire, Alex Andrews, Little Visuals, Jay Mantri, Michal Kulesza, Matthew Henry and one uncredited photographer. The portrait of the man in a leather jacket is by Dami Adebayo, from [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Confidence_is_key_%28Unsplash%29.jpg), also under CC0.

The typeface is [Familjen Grotesk](https://fonts.google.com/specimen/Familjen+Grotesk), under the SIL Open Font License.
