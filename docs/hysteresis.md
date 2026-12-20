---
group: Values and numbers
description: The Hysteresis node for Node-RED turns a number into ON/OFF with separate ON and OFF thresholds, so a heater or a fan does not flicker around one value.
---

# Hysteresis

The Hysteresis node turns a number into ON or OFF using two thresholds instead of one, so the output does not flicker when the value hovers around a limit.

Typical uses: a fan that turns on at 70 % humidity and off only below 65 %; a heater that turns on below 19 °C and off above 21 °C; a pump driven by a tank level.

## Why two thresholds

With a single threshold at 70, a humidity reading that goes 69.9 → 70.1 → 69.8 → 70.2 would switch the fan on and off at every reading. With ON at 70 and OFF at 65, the fan turns on at 70 and stays on until the humidity really drops to 65. Between the two thresholds, the node keeps the state it has.

| Mode | ON when the value is | OFF when the value is |
| ---- | -------------------- | --------------------- |
| `high` – ON above (default) | greater than or equal to the ON threshold | less than or equal to the OFF threshold |
| `low` – ON below | less than or equal to the ON threshold | greater than or equal to the OFF threshold |

Use `high` for cooling, fans and dehumidifiers (on when the value is high), `low` for heating (on when the value is low).

## Configuration

| Property | Description |
| -------- | ----------- |
| Name | The name shown in the flow. |
| Control topic | The topic of the command messages. Default `hysteresis`. |
| Mode | `high` (default) or `low`, see the table above. |
| ON threshold | The value that switches the state to ON. Default 70. |
| OFF threshold | The value that switches the state to OFF. Default 65. |
| Initial state ON | The state after a deploy or a restart. Default OFF. Nothing is sent at start. |
| Emit only on change | When on (default), output 1 sends only when the state changes. When off, every valid reading sends the current state. |
| Input | The message property that holds the number. Default `payload`. Numbers, numeric texts such as `"21.5"` and booleans (`true` = 1) are accepted. |
| Translator | An optional [Translator](translator.md); the evaluation always uses the number. |
| On payload / Off payload | What output 1 sends in `msg.payload`, of any type. Default `true` / `false`. |

## Outputs

**Output 1 – state.** A copy of the input message with:

- `msg.payload`: the On or Off payload;
- `msg.event`: `state_changed`, or `state_confirmed` when the state did not change (only with **Emit only on change** off);
- `msg.hysteresis`: `{ state, changed, mode, value, onThreshold, offThreshold }`.

**Output 2 – diagnostics.** Messages with topic `<control topic>/event` and the details in `msg.payload`, whose `event` is:

- `state_changed`, at every change of state;
- `invalid_input`, when the value is missing or not a number (with the value and the property);
- `reset` and `status`, answering the commands below.

## Commands

Send them with `msg.topic` equal to the **Control topic**:

| Message | Effect |
| ------- | ------ |
| `msg.onThreshold = 72`, `msg.offThreshold = 66` | Change the thresholds. |
| `msg.state = true` | Forces the state (`true` ON, `false` OFF) and sends it on output 1. |
| `msg.reset = true` | Goes back to the initial state and sends a `reset` diagnostic. |
| `msg.status = true` | Sends the current state and thresholds on output 2. |

## Permanent lock

`msg.permanentLockState` works with any topic, and freezes output 1 until you unlock it, for example while you are on holiday or during maintenance:

| Value | Effect |
| ----- | ------ |
| `"lock"` | Stops sending states. Readings are ignored. |
| `"lockOn"` | Forces ON, sends the On payload once, then stops sending. |
| `"lockOff"` | Forces OFF, sends the Off payload once, then stops sending. |
| `"unlock"` | Back to normal. |

While locked, the commands on the control topic still work (thresholds, `state`, `reset`, `status`), but `msg.state` only changes the state without sending it.

## Example

Import **Menu (☰) → Import → Examples → node-red-contrib-boolean-logic-ultimate → HysteresisUltimate**: it includes the lock commands and the diagnostics.

## Good to know

- Keep the OFF threshold below the ON threshold in `high` mode, and above it in `low` mode; the distance between them is the hysteresis.
- Changes made with commands last until the next deploy or restart.
