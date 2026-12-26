# Jyothsna Tarot

A website for personal tarot readings: book a reading, lay the cards yourself, and look up all 78 cards.

| Page | What it does |
|---|---|
| `index.html` | Tonight's moon, card for today, list of readings, questions, booking through WhatsApp |
| `reading.html` | Free reading with a full deck: one card, three cards, two paths, relationship, Celtic Cross. Readings can be saved in the browser |
| `cards.html` | The meaning of every card, upright and reversed, with search. Link to one card with `cards.html#the-moon` |

## Fill in the details

Open `js/config.js`. It is the only file you need to edit: WhatsApp number, phone, email, Instagram, city, hours, the readings with time and price, and a text and photo about Jyothsna. Anything left as `""` is hidden on the site.

After any change, raise `VERSION` in `sw.js` (for example `jt-1` to `jt-2`) so that returning visitors get the new version.

## Run it

There is nothing to install or build. Start a small server in this folder and open http://localhost:8000:

```bash
python3 -m http.server 8000
```

## Where things are

- `js/data-cards.js`: names, key words, meanings and layouts
- `js/data-pictures.js`: what each picture shows
- `js/moon.js`: calculates the real phase of the moon
- `css/site.css`: the design. Colours and fonts are at the top

## Credits

Card pictures: Rider-Waite-Smith tarot, first published in 1909, drawn by Pamela Colman Smith. Public domain, from [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Rider-Waite_tarot_deck). The card back, moon and texts were made for this site.
Fonts: Goudy Bookletter 1911 and Manrope, from Google Fonts.

Tarot is for reflection and personal guidance. It does not replace medical, legal or financial advice.
