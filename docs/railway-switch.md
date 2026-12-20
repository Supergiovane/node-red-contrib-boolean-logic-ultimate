---
group: Logic and routing
description: The Railway Switch node for Node-RED routes every message to one of up to 10 outputs, chosen at runtime by a switcher message.
---

# Railway Switch

The Railway Switch node works like a railway junction: every message goes out of one output, and a switcher message chooses which one. It has from 1 to 10 outputs, numbered from 0.

Typical uses: send a notification to a different device depending on who is home; choose the scene of a room depending on the time of day.

<img src="../img/railroadSwitchScambio.png" alt="A railway junction: the switch decides which track the train takes" width="60%">

## How it works

- Messages with the **Switcher topic** **move the switch**. They are never sent on.
- All the other messages are the **trains**: each one goes out, unchanged, of the output the switch points to.

The switcher message carries the output number, from `0` (the first output) to the number of outputs minus 1:

```json
{ "topic": "switcher", "payload": 2 }
```

This sends every following message to the third output (PIN 2). `false` counts as `0` and `true` as `1`, so a two-output switch can be driven by a true/false signal.

## Configuration

| Property | Description |
| -------- | ----------- |
| Name | The name shown in the flow. A name also publishes the selected output to Cerebrum Ultimate, if installed. |
| Switcher topic | The topic of the switcher messages. Default `switcher`. |
| Output pins | How many outputs the node has, from 1 to 10. Default 5. |
| Input | The property of the switcher message that holds the output number. Default `payload`. |
| At node-red start | The output selected when the flow starts. |
| Translator | An optional [Translator](translator.md) that turns words into output numbers, see below. |

## Words instead of numbers

With a translator, the switcher message may carry a word. Each translator row is `word:output number`, for example:

```text
morning:0
afternoon:1
night:2
```

Now `{ "topic": "switcher", "payload": "night" }` selects output 2. Words are compared without regard to case.

## Example

<img src="../img/railwaySwitch.png" alt="Railway Switch example flow" width="60%">

Import **Menu (☰) → Import → Examples → node-red-contrib-boolean-logic-ultimate → RailwaySwitchUltimate**: send `switcher` 0, 1 or 2, then send data and watch which debug node receives it. There is also a [video](https://youtu.be/iPVyiwDIUMg).

## Good to know

- An output number outside the range is refused: the switch stays where it was and the status shows *Invalid PIN*.
- Messages without a topic are trains, never switcher messages.
- Punctuation is ignored when the topic is compared: `my-switch` and `myswitch` are the same topic.
- The position is not kept across a restart: it starts again from **At node-red start**.
