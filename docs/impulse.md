---
group: Timing
description: The Impulse node for Node-RED plays a small script of timed commands (send, wait, restart), for garage doors, fans and appliances driven by pulses.
---

# Impulse

The Impulse node plays a small script of timed commands: send a value, wait, send another value, and so on. You write the script in the node, one command per line.

Typical uses: a garage door that opens with a one-second pulse on a relay; a fan whose speed is set by a sequence of button presses.

<img src="../img/Impulse.png" alt="Impulse node that turns on a fan and sets its speed" width="60%">

## How it works

Send `true` to play the script from the top; send `false` to stop it where it is. Each `send` line sends a message whose `msg.topic` is the node's name and whose `msg.payload` is the value of the line.

## Commands

| Command | Effect | Example |
| ------- | ------ | ------- |
| `send:value` | Sends a message with this payload. `true` and `false` are sent as booleans, numbers such as `100` or `-2.5` as numbers, a JSON object such as `{"brightness":80}` as an object, anything else as text. | `send:true` |
| `wait:ms` | Waits this many milliseconds. | `wait:1000` |
| `restart` | Starts the script again from the top, without end until you send `false`. | `restart` |
| `// text` | A comment: ignored. | `// open the garage` |

```text
// Garage door: one-second pulse on the relay
send:true
wait:1000
send:false
```

## Configuration

| Property | Description |
| -------- | ----------- |
| Name | The name shown in the flow, and the `msg.topic` of the messages sent. Default topic `Impulse`. |
| Input | The message property that starts or stops the script. Default `payload`. |
| Commands | The script, one command per line. |

## Input messages

| Message | Effect |
| ------- | ------ |
| `msg.payload = true` | Plays the script. If it is already playing, the message is ignored (status: *Already running. Stop me first.*). |
| `msg.payload = false` | Stops the script. |

## Example

The picture above turns on a LucePlan Blow fan and sets speed 1 with a sequence of pulses. Import a simpler one from **Menu (☰) → Import → Examples → node-red-contrib-boolean-logic-ultimate → ImpulseUltimate**, or watch the [video](https://youtu.be/PdLEWtKsNv8).

## Good to know

- Only real booleans start and stop the script: the texts `"true"` and `on` do nothing.
- Since version 1.2.23 `send:100` sends the number `100`; before, it sent the text `"100"`. A value such as `007` is not a valid number and is still sent as text.
- A `wait` with a value that is not a number stops the script and the status shows the wrong line.
- Commands are not case-sensitive (`SEND:true` works); values are sent exactly as written.
