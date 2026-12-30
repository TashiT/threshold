# Threshold

*A world where nothing is born until the impossible lines up.*

![The world on the left, with the empty center and the fullest quarter lit up, and the law it must meet on the right](media/law.jpg)

Threshold is an endless generative artwork. Thirty-four circles drift through a dark square, and at every moment the world is held to a law: a list of demands that must be met in order, such as *one gathering of 14 or more*, or *an empty center* at the very same instant as *12 crowded into one quarter*. Nobody steers the circles. The demands are met when chance allows it, or they are not.

When the last demand falls into place, something is born: a strange attractor, a superformula flower, a harmonograph, a branching tree or a times table wound around a circle. No two are planned, and each has a name.

![Ten forms, each grown from a single seed number](media/forms.jpg)

Then it lives. Every form bends the circles by the demands that made it, so a form born of gathering pulls the crowd together, and one born of solitude drives it apart. Forms have weight. They pull on one another, swallow lighter ones, grow, and at the critical mass they break open and scatter. The world that writes the next law is the world its children have already changed.

And at any second, with a chance of one in a million, the square remembers that its edges were always joined. It curls up through a fourth dimension, turns inside out, and shows you that it is not the only one.

![The world, curled into a glassy ring among others like it, under the words: It is not the only one.](media/beyond.jpg)

## See it

Download [`index.html`](index.html) and open it in any modern browser. It is a single file, it works offline, and there is nothing to install.

- **Law** shows the live demand, lights up in the picture exactly what is being counted, and lists every law the world has met.
- **Forms** shows every living form, its weight and what it does to the circles. Any form can be saved at 4096 pixels.
- **Math** prints every equation the piece runs on, with a rehearsal of the rare event for those who would rather not wait 11.6 days, the average for an unbroken watch.
- **Controls** set the speed of time, gravity and the critical mass.

## Method

1. **Counting.** Eight quantities are measured at every step, among them the largest connected gathering, the number of mutually touching trios and the radius of the empty center.
2. **Laws.** A law has five to eight steps. Each step asks for one demand, or for two at the same instant. Targets are percentiles of what this world did in its last 8,000 steps, so the world sets its own bar and the bar moves with it.
3. **Forms.** One seed determines a form completely, through one or two of five known constructions: the De Jong attractor, Gielis's superformula, a damped harmonograph, a recursive tree and modular multiplication on a circle.
4. **Influence and gravity.** Each form acts on circles within 170 units through the demands of its own law. Forms attract one another by Newton's law with Plummer softening.
5. **The rare event.** The square with joined edges is a flat torus. The event embeds it in four dimensions as a Clifford torus, rotates it there and draws its perspective shadow.

The printed equations are not decoration. The tests work the rules out again from the page's text and compare the result with the running piece.

## Repository

| Path | Contents |
| --- | --- |
| `index.html` | The finished piece, one file |
| `src/` | `rules.js` circles, counting and laws, `view.js` drawing, forms and panel, `beyond.js` the rare event, `page.html` text, layout and equations |
| `tests/` | `formulas.js` and `drawing.js` check the equations, `same.js` compares the rules with an earlier version, `fonts.js` lists the fonts in use |
| `original/Threshold.html` | The first version of the piece |

To build: `npm install`, `pip install fonttools brotli`, then `npm run build`. To test: `npm test`.

## Your data

The page sends nothing anywhere and loads nothing from other sites. The state of your world (its laws, forms, settings and any rare visitor) is kept in your own browser, and *Empty the world* clears it.

## License

No license has been chosen yet, so all rights remain with the author. Fonts and libraries are credited in [THIRD-PARTY.md](THIRD-PARTY.md).
