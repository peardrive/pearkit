# Foundations

Foundations are the look everything shares. They are the colours, the type, the icons and the themes that a screen is made of before it becomes a screen. Nothing here is a feature you add to an app; it is the language the rest of pearkit speaks.

The most important idea is that a component never invents a colour, a size or a word style. It asks for one by name. A button says “use the primary colour”, not “use `#a6ce39`”. That indirection is what lets a whole app change its look by changing one theme, and it is why the same component feels at home in Pear Dark, Pear Light and a custom theme.

Colours are exposed in three ways, and they all point at the same token. In Tailwind you write a class such as `bg-primary` or `text-muted`. In JavaScript you read `useTheme().colors.primary`. On the web, `ThemeProvider` also publishes each token as a CSS variable, which is what makes the Tailwind classes follow the active theme without a rebuild. Use the class first; reach for the raw value only when a technology cannot see the theme, such as an SVG fill or a native shadow.

Type and icons work the same way. Text should come from pearkit's `Text` component rather than a bare React Native `Text`, because `Text` already knows the family, the scale, the weight and how to truncate. Icons should be named and tinted with a token, so a status colour stays a status colour in every theme.

Words that arrive from somewhere else — a chat message, an agent's answer, a file's description — go through `MarkdownText` rather than a second Markdown library. It reads the small subset people actually write and draws it with `Text`, so the scale still applies and a message cannot bring its own typography. Light is a foundation too: `LinearGradient` and `RadialGlow` paint the sidebar, the progress bars and the soft corner of a detail pane, and they are the only place a gradient is drawn by hand.

The theme is a plain object, which means it can be nested, overridden or created from another theme. Both built-in schemes are real: a new surface should be checked in Pear Dark and Pear Light before it is considered finished. A custom theme is usually a small set of token overrides on top of one of them, not a screen full of exceptions.

If what you are adding has behaviour or responds to a press, it belongs in a later category. Foundations is for the things that make those pieces look and feel like pearkit.
