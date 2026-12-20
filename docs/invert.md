---
group: Logic and routing
description: The Invert node for Node-RED turns true into false and false into true, and also accepts Home Assistant states such as on/off.
---

# Invert

The Invert node sends the opposite of what it receives: `true` becomes `false`, `false` becomes `true`. It is the NOT gate of the set.

Typical uses: a NAND or NOR gate (an Invert after the AND or OR output of [Boolean Logic](boolean-logic.md)), or a contact that reads "closed" when you want "open".

## How it works

The node reads the **Input** property, turns it into true or false, and sends a copy of the whole message with `msg.payload` set to the opposite value. Topic and every other property stay as they were.

Texts and numbers are converted with the translator: `on` → `false`, `off` → `true`, `1` → `false`, `open` → `false`, and so on.

## Configuration

| Property | Description |
| -------- | ----------- |
| Name | The name shown in the flow. |
| Input | The message property that holds the value. Default `payload`. |
| Translator Input | An optional [Translator](translator.md) with your own word list. |

## Input and output

- **Input:** any message whose **Input** property holds a value that can be turned into true or false.
- **Output:** the same message, with `msg.payload` inverted (always a boolean, also when the input was a text such as `on`).

A value that cannot be converted is not sent on, and the status shows *Received non convertible boolean value*.

## Example

Import **Menu (☰) → Import → Examples → node-red-contrib-boolean-logic-ultimate → InvertUltimate**: it inverts `on`/`off` texts like the ones Home Assistant sends. There is also a [video](https://youtu.be/A41x8VevZD8).

## Good to know

- The result is always written to `msg.payload`, even when **Input** reads another property.
