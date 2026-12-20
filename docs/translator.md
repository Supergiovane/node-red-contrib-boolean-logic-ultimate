---
group: Tools and helpers
description: The Translator configuration of Boolean Logic Ultimate turns words such as on, open and home, numbers and expressions like {{value>=50}} into true or false.
---

# Translator

The Translator is not a node of the flow but a shared configuration: a word list that tells the logic nodes which values mean `true` and which mean `false`. One list can be used by many nodes.

Typical uses: Home Assistant sends `on`/`off`, `open`/`closed`, `home`/`not_home`; an alarm panel sends `violated`/`normal`; a boiler sends a temperature, and you want `true` above 50 °C.

## The default list

Without a translator, the nodes already understand these values (case does not matter):

| true | false |
| ---- | ----- |
| `true`, `1`, `on`, `open`, `active`, `home`, `violated` | `false`, `0`, `off`, `closed`, `close`, `inactive`, `not_home`, `normal` |

Any other text or number, `2` included, is not understood: the node ignores the message and its status says so.

## Your own list

1. In the node (Boolean Logic, Invert, Filter, Interrupt Flow…) open **Translator Input** and choose **Add new translator-config**.
2. Give it a name, and edit the rows of **Translate**. The new list starts with the common Home Assistant words.
3. Use the same translator in every node that needs it.

![The Translate editor with words and two expressions](../image.png)

Each row is `value:true` or `value:false`:

```text
on:true
off:false
open:true
closed:false
{{value>=50}}:true
{{value<50}}:false
```

**Expressions.** A row written as `{{expression}}:true` is computed with the incoming value in place of `value`. With the rows above, `72` becomes `true` and `31` becomes `false`. Any JavaScript comparison works, for example `{{value*2 <= 3}}:true`.

The rows are read from the top: the first row that matches decides.

## Which nodes use it

- **To turn values into true/false:** [Boolean Logic](boolean-logic.md), [Invert](invert.md), [Filter](filter.md), [Toggle](toggle.md), [Interrupt Flow](interrupt-flow.md) (its control messages), [Staircase Light](staircase-light.md) (its trigger), and the diagnostics of the [Rate Limiter](rate-limiter.md).
- **Only the default list:** [Blinker](blinker.md), which has no translator setting of its own.
- **To turn words into output numbers:** [Railway Switch](railway-switch.md), where a row such as `night:2` selects output 2.

## Good to know

- A translator **replaces** the default list, it does not add to it. If you remove `on:true` from your list, `on` is no longer understood by the nodes that use it.
- The comparison is not case-sensitive: `ON`, `On` and `on` are the same.
- `normal` and `violated` (alarm sensors) are in the default list but not in a new translator: add them if you need them.
