# Personalised cards

`personalise.py` takes a card's original two-page A5 PDF from Canva (front,
then the back with the logo) and makes a personalised copy:

- the buyer's words on the front (a name, or a line such as "Love from the
  Johnson family"), set in Amatic SC to match the card's own lettering;
- a typed message on the inside right page, in Lora italic;
- a fold-ready A4 PDF (page 1 outside, page 2 inside) and an A5 PDF.

Print the A4 file double-sided and choose **flip on short edge**, then fold.
Without a duplex printer, print page 1, put the sheet back in the tray
printed side down and print page 2.

```
python3 personalise.py --card daisy-bouquet-birthday-card --src src/daisy.pdf \
  --front "Nan" --inside "Happy birthday Nan!\nAll our love, Joe and Becca x"
```

## Adding a card

Each card needs an entry in `cards.json` saying where the words go. Positions
are in points from the top-left of the A5 front (render the front at 72 dpi and
read the pixel position). `cover` blanks out an existing line so it can be
rewritten with the name in it. `max_chars` is the longest entry to allow on the
website or Etsy.

The print PDFs live in Google Drive. Keep them, and anything in `out/`, out of
this repository: it is public.
