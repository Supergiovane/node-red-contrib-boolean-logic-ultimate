---
group: Tools and helpers
description: The Simple Output node for Node-RED sends true on its first output and false on its second at every incoming message, whatever the message contains.
---

# Simple Output

The Simple Output node turns any message into a `true` and a `false`: at every message it sends `true` on output 1 and `false` on output 2.

Typical use: a trigger that carries the wrong value. A schedule node sends a timestamp at sunset; wire output 1 to the light and you have a `true` without writing a Function node.

<img src="../img/SimpleOutput.png" alt="Simple Output: any message in, true on output 1 and false on output 2" width="60%">

## How it works

Each output sends a copy of the incoming message, with `msg.payload` replaced: `true` on output 1, `false` on output 2. Topic and every other property stay as they were. The content of the message does not matter.

## Configuration

| Property | Description |
| -------- | ----------- |
| Name | The name shown in the flow. |

## Example

Import **Menu (☰) → Import → Examples → node-red-contrib-boolean-logic-ultimate → SimpleOutputUltimate**, or watch the [video](https://youtu.be/tCKolVculuw).
