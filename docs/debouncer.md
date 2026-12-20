---
group: Timing
description: The Debouncer node for Node-RED lets one message through from a burst of fast ones: the first, the last after a quiet pause, or both.
---

# Debouncer

The Debouncer node waits until the messages stop coming for a while, and lets through only one of them: the first, the last, or both. It is the simple version of the [Rate Limiter](rate-limiter.md), with only the debounce mode.

Typical uses: a contact that bounces and sends five changes in a second; a sensor that sends a flood of readings when it changes; a button pressed several times in a row.

<img src="../img/debouncer.png" alt="Debouncer: many close messages on the left, one message out on the right" width="80%">

On the left, many messages arrive close together; the node waits for a short pause, then lets through only the useful one.

## How it works

Every message restarts a quiet-time timer of **Wait** milliseconds. While messages keep coming, the timer keeps restarting. What goes out depends on **Emit**:

| Emit | What goes out |
| ---- | ------------- |
| Send only the last message after the pause (default) | Nothing during the burst; the last message once the line has been quiet for **Wait** ms. |
| Send first message immediately | The first message at once; the others are dropped until the line has been quiet for **Wait** ms. |
| Send first immediately and last after the pause | The first at once, and the last after the pause. A message that arrives alone goes out twice: at once and after the pause. |

Messages go out unchanged.

## Configuration

| Property | Description |
| -------- | ----------- |
| Name | The name shown in the flow. |
| Wait (ms) | The quiet time. Default 500. |
| Emit | See the table above. |
| Control topic | The topic of the command messages. Default `debouncer`. |

## Commands

Send them with `msg.topic` equal to the **Control topic**:

| Message | Effect |
| ------- | ------ |
| `msg.reset = true` | Cancels the timer and forgets the waiting message. |
| `msg.flush = true` | Sends the waiting message now. |
| `msg.wait = 1000` | Sets the quiet time, in milliseconds. |
| `msg.emitOn = "leading"` | Changes **Emit**: `leading` (first), `trailing` (last) or `both`. |
| `msg.status = true` | Refreshes the status. |

## Example

Import **Menu (☰) → Import → Examples → node-red-contrib-boolean-logic-ultimate → DebouncerUltimate**: press BURST, then try the LEADING/TRAILING/BOTH and FLUSH/RESET buttons. There is also a [video](https://youtu.be/t45kaMQzm5Q).

## Good to know

- The node does not look at the content: all messages, whatever their topic, share the same timer. Use one Debouncer per sensor.
- The status shows the mode (`L`, `T` or `B`), whether it is waiting, and how many messages passed and were dropped.
