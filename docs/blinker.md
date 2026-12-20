---
group: Timing
description: The Blinker node for Node-RED blinks a light or a LED at a set interval, with two opposite outputs and a chosen state when it stops.
---

# Blinker

The Blinker node makes something blink: a light, a LED, a siren. While it runs, it sends `true` and `false` alternately at a set interval.

Typical uses: blink the garden lights when the alarm goes off; blink a LED on a keypad while the house is being armed.

<img src="../img/blinker.png" alt="Blinker node driving a signalling LED" width="60%">

## How it works

- Send `true` to start blinking; send `false` to stop. `on`/`off`, `1`/`0` and the other words of the default [Translator](translator.md) list work too; any other value is ignored.
- While it blinks, the node sends at every interval: output 1 alternates `true`, `false`, `true`…; output 2 always sends the opposite of output 1.
- When it stops, it sends once the **stop behavior** value of each output, so the light is left in a known state.

Each message carries `msg.payload` and the `msg.topic` of the last message received.

## Configuration

| Property | Description |
| -------- | ----------- |
| Name | The name shown in the flow. A name also publishes whether it is blinking to Cerebrum Ultimate, if installed. |
| Input | The message property that starts or stops the blinker. Default `payload`. |
| Blink every (in milliseconds) | The interval between two changes. Default 500. |
| PIN1 stop behavior | What output 1 sends when the blinker stops: **Send false** (default) or **Send true**. |
| PIN2 stop behavior | The same, for output 2. |
| Autostart | **Start the blinker automatically** when the flow starts, without waiting for a `true`. Default: don't. |

## Input messages

| Message | Effect |
| ------- | ------ |
| `msg.payload = true` (or `on`, `1`…) | Starts blinking (restarts it if already running). |
| `msg.payload = false` (or `off`, `0`…) | Stops blinking and sends the stop values. |
| `msg.interval = 2000` | Changes the interval, in milliseconds. If the blinker is running, the new interval applies at once. |

## Example

Import **Menu (☰) → Import → Examples → node-red-contrib-boolean-logic-ultimate → BlinkerUltimate**: start, stop and change the interval. There is also a [video](https://youtu.be/HtMoutMFB6A).

## Good to know

- A value outside the default list (for example `"maybe"`) changes nothing, and the status shows *Invalid input*. Before version 1.2.23 only a boolean `true` started the blinker, and any other value stopped it.
- When the flow is redeployed or Node-RED stops, the blinker stops and sends its stop values.
