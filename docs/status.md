---
group: Tools and helpers
description: The Status node for Node-RED shows any property of a passing message under the node in the editor, and passes the message on unchanged.
---

# Status

The Status node shows a property of every message that passes through it, as text under the node in the editor, and sends the message on unchanged. It is a debug node that stays in the flow.

Typical use: see at a glance the last temperature, the last state of a door or the last value of a property deep inside a message, without opening the debug sidebar.

<img src="../img/Status.png" alt="Three Status nodes showing different properties of the same message" width="60%">

## Configuration

| Property | Description |
| -------- | ----------- |
| Name | The name shown in the flow. |
| Show | The property to show, without `msg.`: `payload`, `topic`, or a path such as `mycar.color` or `payload.temperature`. Default `payload`. |

## How it works

The message always goes on, unchanged. The status shows the value of **Show** with the day and time it arrived, in green; if the property does not exist, it shows *… is undefined* in red.

## Example

Import **Menu (☰) → Import → Examples → node-red-contrib-boolean-logic-ultimate → StatusUltimate**, or watch the [video](https://youtu.be/m3p06PN3rTI).

## Good to know

- An object is shown as `[object Object]`: point **Show** to one of its fields instead, for example `payload.temperature`.
