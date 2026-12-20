---
group: Timing
description: The Staircase Light node for Node-RED turns a light on for a set time at every trigger, warns before switching it off, and takes on/off/extend commands.
---

# Staircase Light

The Staircase Light node is the timer of a stairwell light: a trigger turns the light on, and after the set time the node turns it off by itself. Shortly before, it can send a warning, so you can dim or blink the light and let people know it is about to go off.

Typical uses: stairs, corridors, a garage, a cellar: any light that a motion sensor or a button turns on for a while.

## How it works

1. A `true` on the input (from a motion sensor, a button…) turns the light on: output 1 sends the **On payload**, and the timer starts.
2. If **Warning before off** is enabled, output 2 sends the **Warning payload** a few seconds before the end, with `msg.remaining` set to the seconds left.
3. When the time is up, output 1 sends the **Off payload**.

A new trigger while the light is on restarts the timer (unless you disable **Restart on trigger**), but does not send the On payload again.

| Output | Sends | `msg.event` |
| ------ | ----- | ----------- |
| 1 | On payload, then Off payload | `on`, `off` |
| 2 | Warning payload, with `msg.remaining` | `warning` |

The messages are copies of the trigger message, with `msg.payload` and `msg.event` set.

## Configuration

| Property | Description |
| -------- | ----------- |
| Name | The name shown in the flow. A name also publishes on/off to Cerebrum Ultimate, if installed. |
| Control topic | The topic of the command messages. Default `stairs`. |
| Duration (s) | How long the light stays on. Default 30. |
| Warning before off | Sends the warning on output 2. Default on. |
| Warning offset (s) | How many seconds before the end the warning comes. Default 5. No warning if the light is on for less than that. |
| Restart on trigger | A trigger while the light is on starts the time again from the beginning. Default on. |
| Allow off input | A `false` on the input switches the light off at once. Default off: `false` is ignored, so a motion sensor going quiet does not cut the light. |
| Input | The message property read as trigger. Default `payload`. `on`, `1`, `open`… count as true. |
| Translator | An optional [Translator](translator.md). |
| On payload / Off payload | What output 1 sends, of any type. Default `true` / `false`. |
| Warning payload | What output 2 sends. Default the text `warning`. |

## Commands

Send them with `msg.topic` equal to the **Control topic**:

| Message | Effect |
| ------- | ------ |
| `msg.command = "on"` (or `"start"`, or `msg.start = true`) | Turns the light on and starts the timer. |
| `msg.command = "off"` (or `"stop"`, or `msg.stop = true`) | Turns the light off now. |
| `msg.command = "extend"` (or `msg.extend = true`) | Starts the time again from the beginning, if the light is on. |
| `msg.duration = 60` | Sets the duration, in seconds. |
| `msg.warningEnabled = true` | Turns the warning on or off. |
| `msg.warningOffset = 10` | Sets the warning offset, in seconds. |

## Example

Import **Menu (☰) → Import → Examples → node-red-contrib-boolean-logic-ultimate → StaircaseLightUltimate**. There is also a [video](https://youtu.be/W8iwIqOSB30).

## Good to know

- The status shows the seconds left and, in brackets, how many times the light has gone off since the start.
- Changes made with commands last until the next deploy or restart.
- Want the light to stay on while someone keeps moving? Keep **Restart on trigger** enabled and send every motion `true` to the input.
