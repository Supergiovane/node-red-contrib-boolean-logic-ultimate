---
group: Logic and routing
description: The Interrupt Flow node for Node-RED lets messages through or blocks them on command, remembers the last message and can replay it.
---

# Interrupt Flow

The Interrupt Flow node is a gate. While it is open, messages pass through unchanged; while it is closed, they stop. You open and close it with a message that carries a special topic. It also remembers the last message, so you can replay it later.

Typical uses: send notifications only at night; let a motion sensor turn on the stairs light only when it is dark; hold back the junk some nodes send when Node-RED starts.

<img src="../img/if0.png" alt="Interrupt Flow: motion sensor that turns on the stairs light only at night" width="60%">

## How it works

- Messages with the **Trigger by topic** topic **control** the gate. They are never sent on.
- All the other messages are **data**. Each one is remembered as the last message; it is sent on only if the gate is open.

| Control message (topic = Trigger by topic) | Effect |
| ------------------------------------------ | ------ |
| `msg.payload = true` | Opens the gate: data passes. |
| `msg.payload = false` | Closes the gate: data stops (but is still remembered). |
| `msg.play = true` | Sends the remembered message now, with `msg.isReplay = true` added, even if the gate is closed. |
| `msg.reset = true` | Forgets the remembered message. |

`on`, `off`, `1`, `0` and the other translator words work as `true`/`false` too.

## Configuration

| Property | Description |
| -------- | ----------- |
| Name | The name shown in the flow. A name also publishes the gate's state to Cerebrum Ultimate, if installed. |
| Trigger by topic | The topic of the control messages. Default `trigger`. |
| Input | The property of the control message that opens or closes the gate. Default `payload`. |
| At node-red start | **Pass telegrams** (default): the gate starts open. **Block telegrams**: it starts closed. |
| Then | **Nothing** (default), or flip the starting state automatically after 10 to 120 seconds. Any control message cancels the pending flip. |
| Translator Input | An optional [Translator](translator.md) for the control messages. |

## Example: save and replay a state

<img src="../img/if1.png" alt="Interrupt Flow storing the last message and replaying it" width="60%">

1. Send some data: it passes, and the last one is remembered.
2. Send `payload: false` with topic `trigger`: the gate closes. New data stops, but is still remembered.
3. Send `play: true` with topic `trigger`: the last data comes out, marked `isReplay: true`.

```javascript
// In a Function node, with "Trigger by topic" set to "trigger":
msg.topic = "trigger";
msg.play = true;   // replay the last message
return msg;
```

Import the ready flow from **Menu (☰) → Import → Examples → node-red-contrib-boolean-logic-ultimate → InterruptFlowUltimate**, or watch the [video](https://youtu.be/1T1g0HCeYA8).

## Example: block the startup messages

Some nodes (HomeKit bridges, for example) send a default value when Node-RED starts. Put an Interrupt Flow after them with **At node-red start** set to **Block telegrams** and **Then** set to **Toggle above option after 20 seconds**: the gate stays closed for the first 20 seconds, then opens by itself.

## Good to know

- Messages without a topic are data, never control.
- Punctuation is ignored when the topic is compared: `my-trigger` and `mytrigger` are the same topic.
- The open/closed state is not kept across a restart: it starts again from **At node-red start**.
