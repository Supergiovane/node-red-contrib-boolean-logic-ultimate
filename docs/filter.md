---
group: Logic and routing
description: The Filter node for Node-RED sends true messages to the first output and false messages to the second, converting Home Assistant states on the way.
---

# Filter

The Filter node splits messages by their value: `true` goes out of output 1, `false` goes out of output 2.

Typical use: one sensor, two different actions. A door contact sends `open` or `closed`; output 1 turns on the light, output 2 starts a timer to turn it off.

## How it works

The node reads the **Input** property and turns it into true or false (texts such as `on`, `open`, `home` and the numbers `1`/`0` are converted with the translator). Then it sends a copy of the message, with `msg.payload` set to that boolean:

| Value | Output 1 | Output 2 |
| ----- | -------- | -------- |
| true | the message, `payload: true` | nothing |
| false | nothing | the message, `payload: false` |

Topic and every other property of the message stay as they were.

## Configuration

| Property | Description |
| -------- | ----------- |
| Name | The name shown in the flow. |
| Input | The message property that holds the value. Default `payload`. |
| Translator Input | An optional [Translator](translator.md) with your own word list. |

## Example

Import **Menu (☰) → Import → Examples → node-red-contrib-boolean-logic-ultimate → FilterUltimate**: it routes `on`/`off` texts to the two outputs. There is also a [video](https://youtu.be/DXfpXRM-LJA).

## Good to know

- A value that cannot be converted goes nowhere, and the status shows *Received non convertible boolean value*.
- The outgoing `msg.payload` is always a boolean, also when the input was `open` or `1`.
