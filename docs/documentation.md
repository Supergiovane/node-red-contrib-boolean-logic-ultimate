<p align="center">
  <img src="../img/logo-supervibe.png" alt="Boolean Logic Ultimate - Max Supervibe" width="380">
</p>

# Boolean Logic Ultimate

Twenty small nodes for Node-RED that handle the everyday logic of home automation: AND/OR/XOR gates, filters and inverters, timers for stairs and blinking lights, debouncing, hysteresis, limits and simple maths. They remember their inputs across restarts where it matters, and they understand Home Assistant states such as `on`, `off`, `open` and `closed` out of the box.

[![NPM version][npm-version-image]][npm-url]
[![NPM downloads per month][npm-downloads-month-image]][npm-url]
[![NPM downloads total][npm-downloads-total-image]][npm-url]
[![MIT License][license-image]][license-url]
[![youtube][youtube-image]][youtube-url]

<p align="center">
  <img src="../img/readmemain.png" alt="Boolean Logic Ultimate for Node-RED — Max Supervibe" width="70%">
</p>

## Install

In Node-RED open **Menu (☰) → Manage palette → Install**, search for `node-red-contrib-boolean-logic-ultimate` and install it. Or run this command in your Node-RED user directory (usually `~/.node-red`) and restart Node-RED:

```shell
npm install node-red-contrib-boolean-logic-ultimate
```

The nodes appear in the palette under **Boolean Logic Ultimate**. Inject Ultimate is the exception: it sits under **common**, next to the standard Inject node.

## The nodes

Each node has its own page, with its settings, the messages it accepts, what it sends and an example.

### Logic and routing

| Node | What it does |
| ---- | ------------ |
| [Boolean Logic](boolean-logic.md) | AND, OR and XOR of two or more inputs told apart by `msg.topic`. |
| [Invert](invert.md) | Turns `true` into `false` and vice versa. |
| [Filter](filter.md) | Sends `true` to the first output and `false` to the second. |
| [Toggle](toggle.md) | Flips between `true` and `false` at every message. |
| [Comparator](comparator.md) | Compares two numbers (=, ≠, >, <, ≥, ≤) and answers `true` or `false`. |
| [Interrupt Flow](interrupt-flow.md) | A gate that lets messages through or stops them, and can replay the last one. |
| [Railway Switch](railway-switch.md) | Routes messages to one of up to 10 outputs, like a railway junction. |

### Timing

| Node | What it does |
| ---- | ------------ |
| [Blinker](blinker.md) | Blinks a light or a LED at a set interval. |
| [Impulse](impulse.md) | Plays a timed script of commands, such as a garage door pulse. |
| [Staircase Light](staircase-light.md) | Turns a light on for a set time, with a warning before it goes off. |
| [Debouncer](debouncer.md) | Lets one message through from a burst of fast ones. |
| [Rate Limiter](rate-limiter.md) | Limits how often messages pass: debounce, throttle or a fixed number per time window. |
| [Presence Simulator](presence-simulator.md) | Replays a programmed sequence of messages to make the house look lived in. |

### Values and numbers

| Node | What it does |
| ---- | ------------ |
| [Hysteresis](hysteresis.md) | Turns a number into ON/OFF with two thresholds, so it does not flicker around one value. |
| [Min-Max Limiter](min-max-limiter.md) | Keeps a number between a lower and an upper limit. |
| [Math](math.md) | Sums, multiplies or subtracts the values of several topics. |
| [Kalman Filter](kalman-filter.md) | Smooths a noisy sensor reading. |

### Tools and helpers

| Node | What it does |
| ---- | ------------ |
| [Inject](inject.md) | A button that sends `true`, `false`, a toggled value and a JSON message at once. |
| [Simple Output](simple-output.md) | Sends `true` on one output and `false` on the other, whatever arrives. |
| [Status](status.md) | Shows any property of a passing message under the node. |
| [Translator](translator.md) | The shared word list that turns `on`, `open`, `home`, numbers and expressions into `true`/`false`. |

## Settings many nodes share

**Input.** The message property the node reads. It is `payload` by default, which means `msg.payload`; write a path such as `payload.value` or `data.new_state.state` to read a value deeper in the message. The property must hold a plain value (a boolean, a number or a text): an object is treated as missing.

**Translator.** The nodes that expect `true` or `false` also accept common words and numbers: `on`, `open`, `home`, `1` count as `true`; `off`, `closed`, `not_home`, `0` count as `false`. Pick a [Translator](translator.md) configuration in the node to use your own word list instead, for example to treat a temperature of 50 or more as `true`.

**Control topic.** The newer nodes (Debouncer, Rate Limiter, Staircase Light, Presence Simulator, Hysteresis, Min-Max Limiter) take commands at runtime. A message whose `msg.topic` equals the node's **Control topic** is read as a command, such as `msg.reset = true`, and is not processed as a normal input.

**Status.** Every node writes what it is doing under itself in the editor, with the day and time of the last change. When something does not work, look there first: it says, for example, *Received invalid payload from kitchen* or *Arrived topic 1 of 2*.

## Example flows

Every node comes with an example flow. In Node-RED open **Menu (☰) → Import → Examples → node-red-contrib-boolean-logic-ultimate** and pick the node's name. The same flows are in the [`examples/`](../examples/) folder of the repository.

## Cerebrum Ultimate

When [Cerebrum Ultimate](https://www.maxsupervibe.com/docs/cerebrum-ultimate/) is installed in the same Node-RED, the nodes that hold a state are published to it automatically and read-only: **Interrupt Flow** (passing or blocked), **Presence Simulator** (running or stopped), **Staircase Light** (on or off), **Blinker** (blinking or stopped) and **Railway Switch** (the selected output). Only nodes with a name are published, so give a clear name ("Night notifications", "Holiday presence") to the ones you want Cerebrum to know. Cerebrum can use their states in chat, in its history and as triggers of JavaScript routines, and MCP clients such as Claude can read them through the Cerebrum MCP server. Nothing can be switched or changed from Cerebrum through this link, and without Cerebrum nothing changes.

## Changelog and support

- What changed in each version: [CHANGELOG.md](../CHANGELOG.md).
- Questions and bugs: [GitHub issues](https://github.com/Supergiovane/node-red-contrib-boolean-logic-ultimate/issues).
- Videos about these nodes: [the YouTube playlist][youtube-url].

[license-image]: https://img.shields.io/badge/license-MIT-blue.svg
[license-url]: https://github.com/Supergiovane/node-red-contrib-boolean-logic-ultimate/blob/master/LICENSE
[npm-url]: https://npmjs.org/package/node-red-contrib-boolean-logic-ultimate
[npm-version-image]: https://img.shields.io/npm/v/node-red-contrib-boolean-logic-ultimate.svg
[npm-downloads-month-image]: https://img.shields.io/npm/dm/node-red-contrib-boolean-logic-ultimate.svg
[npm-downloads-total-image]: https://img.shields.io/npm/dt/node-red-contrib-boolean-logic-ultimate.svg
[youtube-image]: https://img.shields.io/badge/Visit%20me-youtube-red
[youtube-url]: https://youtube.com/playlist?list=PL9Yh1bjbLAYoRH4IyQB7EL5srHAihiKpy
