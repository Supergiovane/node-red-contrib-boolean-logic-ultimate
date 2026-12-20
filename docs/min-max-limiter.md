---
group: Values and numbers
description: The Min-Max Limiter node for Node-RED keeps a number between a lower and an upper limit (clamp), for dimmers, setpoints and speeds.
---

# Min-Max Limiter

The Min-Max Limiter node keeps a number inside a range: below **Min** it becomes Min, above **Max** it becomes Max, in between it passes unchanged. In maths this is called *clamping*.

Typical uses: keep a dimmable lamp between 10 % and 90 %, where it neither flickers nor overheats; stop a thermostat setpoint from going below 16 °C or above 26 °C; limit a motor speed.

| Input (Min 10, Max 90) | Output |
| ---------------------- | ------ |
| `0` | `10` |
| `50` | `50` |
| `100` | `90` |

## How it works

The node reads the number from the **Input** property, limits it, writes it back to the same property and sends the message. It also adds `msg.clamp`:

```javascript
msg.clamp = {
  clamped: true,  // true when the value was changed
  input: 100,     // the value received
  output: 90,     // the value sent
  min: 10,
  max: 90
}
```

## Configuration

| Property | Description |
| -------- | ----------- |
| Name | The name shown in the flow. |
| Control topic | The topic of the command messages. Default `clamp`. |
| Min (lower limit) | Default 10. |
| Max (upper limit) | Default 90. If Min is greater than Max, the node swaps them. |
| Pass non-numbers | When on, a message whose value is not a number goes out unchanged. When off (default), it is dropped. In both cases a warning appears in the debug sidebar. |
| Input | The message property to read and write. Default `payload`. Numeric texts such as `"42"` are accepted; `true`/`false` count as 1/0. |
| Translator | An optional [Translator](translator.md). |

## Commands

Send them with `msg.topic` equal to the **Control topic**:

| Message | Effect |
| ------- | ------ |
| `msg.min = 20` | Sets the lower limit. |
| `msg.max = 80` | Sets the upper limit. |

Both can be in the same message. The new limits last until the next deploy or restart.

## Good to know

- The status shows the last value and the range, for example `100 [10..90]`; it turns yellow when the value was limited.
- The output value is always a number, also when the input was a numeric text.
