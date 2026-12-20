---
group: Logic and routing
description: The Toggle node for Node-RED flips between true and false at every incoming message, for push buttons that switch a light on and off.
---

# Toggle

The Toggle node answers every message with the opposite of its previous answer: `false`, `true`, `false`, `true`…

Typical use: a push button that sends the same message at every press, and a light that should switch on at the first press and off at the second.

## How it works

The node keeps one value in memory. At every message it flips that value and sends a copy of the message with `msg.payload` set to it. What the message contains does not matter, as long as the **Input** property exists.

The **Initial value** is the value *before* the first message, so the first message gets its opposite:

| Initial value | 1st message | 2nd | 3rd |
| ------------- | ----------- | --- | --- |
| Initialize with True (default) | `false` | `true` | `false` |
| Initialize with False | `true` | `false` | `true` |

## Configuration

| Property | Description |
| -------- | ----------- |
| Name | The name shown in the flow. |
| Input | The message property that must exist. Default `payload`. Its value is not used. |
| Initial value | The starting value, see the table above. |
| Translator Input | An optional [Translator](translator.md). |

## Example

Import **Menu (☰) → Import → Examples → node-red-contrib-boolean-logic-ultimate → toggleUltimate**. There is also a [video](https://youtu.be/VijkMBpt_CM).

## Good to know

- A message without the **Input** property (for example with no `msg.payload`) is ignored and does not flip the value.
- The value is not kept across a restart or a deploy: it starts again from **Initial value**.
- Your button sends both a press and a release? Put a [Filter](filter.md) before the Toggle and use only its `true` output.
