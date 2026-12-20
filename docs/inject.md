---
group: Tools and helpers
description: The Inject Ultimate node for Node-RED is a button that sends true, false, a toggled value and a custom JSON message at once, to test flows quickly.
---

# Inject

The Inject Ultimate node is a button for testing flows. One click sends four messages at once, one per output: `true`, `false`, a value that toggles at every click, and a JSON message you write.

Typical use: wire the output you need to the node you are testing, click, and look at the result, without setting up an inject node for each value. You find it in the palette under **common**, next to the standard Inject node.

<img src="../img/Inject.png" alt="Three Inject Ultimate nodes sending true, false and a toggled value" width="60%">

## Outputs

| Output | Sends |
| ------ | ----- |
| 1 | `msg.payload = true` |
| 2 | `msg.payload = false` |
| 3 | `true` at the first click, `false` at the second, and so on |
| 4 | The message written in **JSON** |

Outputs 1 to 3 send `msg.topic` set to the node's **Topic**.

## Configuration

| Property | Description |
| -------- | ----------- |
| Name | The name shown in the flow. |
| Topic | The `msg.topic` of outputs 1–3. Empty: the first characters of the node's id. |
| JSON | The whole message sent on output 4, for example `{ "payload": 42, "topic": "test" }`. Empty: `payload: false` with the node's topic. |

## Example

Import **Menu (☰) → Import → Examples → node-red-contrib-boolean-logic-ultimate → InjectUltimate**, or watch the [video](https://youtu.be/sYc6L5QQrTw). The [Railway Switch](railway-switch.md) example uses output 4 to send switcher messages.

## Good to know

- The node has no input: it sends only when you click its button in the editor.
- Output 4 sends exactly the JSON you write: add `"topic"` yourself if you need one. If the JSON is not valid, the status shows an error and output 4 sends nothing.
- The toggle of output 3 starts again from `true` after every deploy.
