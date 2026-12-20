---
group: Timing
description: The Rate Limiter node for Node-RED limits how often messages pass, with debounce, throttle and window modes, a diagnostics output and runtime commands.
---

# Rate Limiter

The Rate Limiter node protects your flow from devices that talk too much. It limits how often messages pass, in one of three ways, and tells you on a second output what it held back.

Typical uses: a power meter that sends ten readings a second when you only need one; a chatty sensor that floods a database or a notification service; an API that accepts only a few calls a minute.

## The three modes

| Mode | Rule | Good for |
| ---- | ---- | -------- |
| **Debounce** | Waits until the messages stop for **Wait** ms, then lets one through (the first, the last or both, see **Emit**). | Bursts: contacts that bounce, buttons pressed repeatedly. |
| **Throttle** | At most one message every **Interval** ms. The others are dropped or, with **Also send the last queued message**, the most recent one goes out when the interval ends. | Steady floods: a reading every 100 ms when one a second is enough. |
| **Window** | At most **Max messages** in any period of **Window size** ms. Extra messages are dropped, or with **On limit → Queue last**, the most recent one waits for a free slot. | Quotas: "no more than 5 notifications a minute". |

Messages that pass go out of output 1 unchanged.

## Configuration

| Property | Description |
| -------- | ----------- |
| Name | The name shown in the flow. |
| Mode | Debounce (default), Throttle or Window. |
| Control topic | The topic of the command messages. Default `rate`. |
| Stats every (s) | Sends a summary on output 2 every so many seconds. `0` (default) sends none. |
| Input | The message property shown in the diagnostics. Default `payload`. It does not change what passes. |
| Translator | An optional [Translator](translator.md), used for the `propertyBoolean` field of the diagnostics. |
| Wait (ms) | Debounce: the quiet time. Default 500. |
| Emit | Debounce: **Send first message immediately**, **Send only the last message after the pause** (default) or **both**. |
| Interval (ms) | Throttle: the minimum time between two messages. Default 1000. |
| Also send the last queued message | Throttle: send the most recent dropped message when the interval ends. Default off. |
| Window size (ms) | Window: the length of the moving window. Default 1000. |
| Max messages | Window: how many messages may pass in the window. Default 10. |
| On limit | Window: **Drop** (default) the extra messages, or **Queue last** to keep the most recent one and send it as soon as there is room. |

## Outputs

**Output 1** sends the messages that pass.

**Output 2** sends diagnostics:

- for every message held back, a message with topic `<control topic>/drop` and this payload:

  ```javascript
  {
    mode: "throttle",
    reason: "dropped-throttle",
    msg: { /* the message that was held back */ },
    passed: 12,            // messages passed so far
    dropped: 3,            // messages held back so far
    property: "payload",   // the Input property
    propertyValue: 21.5,   // its value in the message held back
    propertyBoolean: undefined // that value as true/false, when the translator knows it
  }
  ```

  `reason` is `suppressed-debounce`, `dropped-throttle` or `dropped-window`.
- every **Stats every** seconds, a message with topic `<control topic>/stats` and payload `{ mode, state, passed, dropped }`.

## Commands

Send them with `msg.topic` equal to the **Control topic**:

| Message | Effect |
| ------- | ------ |
| `msg.reset = true` | Clears timers and the waiting message. |
| `msg.flush = true` | Sends the waiting message now. |
| `msg.mode = "throttle"` | Switches mode (`debounce`, `throttle` or `window`) and clears the state. |
| `msg.wait`, `msg.interval`, `msg.windowSize`, `msg.maxInWindow` | Change the matching setting. The value must be a number, not a text. |

A message on the control topic that carries none of these is handled as a normal message.

## Example

Import **Menu (☰) → Import → Examples → node-red-contrib-boolean-logic-ultimate → RateLimiterUltimate**: press BURST and watch outputs 1 and 2, then try RESET, FLUSH and CHANGE MODE. There is also a [video](https://youtu.be/_L1tIbxmqRI).

## Good to know

- The node does not look at topics: all messages share the same limit. Use one Rate Limiter per source if each must be limited on its own.
- In debounce mode, only **Send first message immediately** reports dropped messages on output 2; the other choices simply wait.
- The status shows the mode (`DB`, `TH`, `WN`), the state (idle, waiting, cooldown, blocked) and the passed/dropped counters. The counters start again from zero at every deploy.
- Need only debounce? The [Debouncer](debouncer.md) is simpler.
