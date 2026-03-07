# Japanese Vocabulary Evaluator

Evaluate your Japanese vocabulary with this website.

Introduce new words you learn and add them to the database. Then, metrics about how much vocabulary per JLPT level will be shown.

You can access the web page [here](https://tango.jmermar.dev).

## How it works

The frontend is built with React, Next.js, and Tailwind. To run this repository locally, do:

```
npm run dev
```

The words are stored in the browser's localStorage for this page, allowing for persistence upon tab close.

## Credits

This project uses [Kuromoji](https://github.com/takuyaa/kuromoji.js) for morphological analysis and [JLPT_Vocabulary](https://github.com/Bluskyo/JLPT_Vocabulary) vocabulary lists by Bluskyo.
