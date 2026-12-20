---
group: Timing
description: The Presence Simulator node for Node-RED replays a programmed sequence of messages, with random delays, to make an empty house look lived in.
---

# Presence Simulator

The Presence Simulator node replays a sequence of messages that you program: turn on the kitchen light, wait 20 minutes, turn it off, turn on the living room… With random delays, the house looks lived in while you are away.

## How it works

The **Sequence** has one event per line, written in JSON. Each event waits its `delay` (in milliseconds), then sends its message. When the last event has been sent, the sequence starts again from the first one if **Loop sequence** is enabled, or stops.

```text
{"delay": 0, "topic": "kitchen", "payload": true}
{"delay": 1200000, "topic": "kitchen", "payload": false}
{"delay": 5000, "topic": "living", "payload": true}
{"delay": 1800000, "topic": "living", "payload": false}
```

This turns on the kitchen at once, off after 20 minutes, the living room 5 seconds later, and off after 30 minutes.

| Field of an event | Meaning |
| ----------------- | ------- |
| `delay` | Required. Milliseconds to wait before sending this event, counted from the previous one. |
| `topic` | The `msg.topic` sent. Default `presence`. |
| `payload` | The `msg.payload` sent. |
| `properties` | An object whose fields are added to the message, for example `{"brightness": 60}`. |

Lines that are not valid JSON, or have no `delay`, are skipped.

With **Random delays**, each delay changes by up to **Jitter** percent at every run: with 10 %, a 20-minute delay becomes anything between 18 and 22 minutes.

## Configuration

| Property | Description |
| -------- | ----------- |
| Name | The name shown in the flow. A name also publishes running/stopped to Cerebrum Ultimate, if installed. |
| Control topic | The topic of the command messages. Default `presence`. |
| Auto start | Starts the sequence when the flow starts. Default off. |
| Loop sequence | Starts again from the first event after the last one. Default on. |
| Random delays | Varies the delays at random. Default off. |
| Jitter (%) | How much the delays may vary. Default 10. |
| Input | The property that holds the payload of an event added at runtime (see below). Default `payload`. |
| Translator | Not used by this node. |
| Sequence | The events, one JSON object per line. |

## Commands

Send them with `msg.topic` equal to the **Control topic**:

| Message | Effect |
| ------- | ------ |
| `msg.command = "start"` (or `msg.start = true`) | Starts playing, from where it stopped. |
| `msg.command = "stop"` (or `msg.stop = true`) | Stops playing. |
| `msg.reset = true` | Stops and goes back to the first event. |
| `msg.sequence = [ {...}, {...} ]` | Replaces the sequence with this array of events, and goes back to the first. |
| `msg.loop = true` | Turns **Loop sequence** on or off. |
| `msg.randomize = true` | Turns **Random delays** on or off. |
| `msg.jitter = 20` | Sets the jitter, in percent. |

**Adding an event.** A message with a numeric `msg.delay` (and any topic other than the control topic) adds one event at the end of the sequence, with that delay, its topic and the value of its **Input** property as payload.

## Example

Import **Menu (☰) → Import → Examples → node-red-contrib-boolean-logic-ultimate → PresenceSimulatorUltimate**: use START, STOP and RESET. There is also a [video](https://youtu.be/VqI3Qeyx0Bg).

## Good to know

- Start the simulator when you leave and stop it when you come back: for example, from your alarm's "armed away" state, or from Home Assistant's presence.
- The `delay` of an event is the wait *before* it: put `0` on the first line to start at once.
- Events added at runtime and sequences sent with `msg.sequence` last until the next deploy or restart.
