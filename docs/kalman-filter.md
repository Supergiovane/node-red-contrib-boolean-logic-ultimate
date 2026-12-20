---
group: Values and numbers
description: The Kalman Filter node for Node-RED smooths noisy sensor readings, such as temperature, distance or signal strength, with two tuning parameters.
---

# Kalman Filter

The Kalman Filter node smooths a noisy reading. Each number that comes in leaves as a better estimate of the real value, based on the readings before it.

Typical uses: a temperature or distance sensor that jumps up and down; Wi-Fi or Bluetooth signal strength used for presence; a tank level read by an ultrasonic sensor.

![Noisy readings (red) and the Kalman estimate (purple) around the real value (green)](../img/image.png)

## How it works

The filter keeps an estimate and corrects it a little at every reading. How much it trusts a new reading depends on two parameters, which the node passes to [kalmanjs](https://github.com/wouterbulten/kalmanjs) as its `R` and `Q`:

| Field | What it means | Raise it to | Lower it to |
| ----- | ------------- | ----------- | ----------- |
| Process noise (R) | How fast the real value may change. | follow real changes faster (less smoothing) | smooth more |
| Measurement noise (Q) | How noisy the readings are. | smooth more | follow real changes faster |

The defaults (R 0.01, Q 3) smooth strongly, which suits slow values such as temperatures. If the output lags behind real changes, raise R or lower Q; if it is still jumpy, do the opposite.

Before version 1.2.23 the two fields were labelled the other way round (*Measurement noise (R)* and *Process noise (Q)*). Only the labels changed: your settings and the filter's behaviour stay the same.

## Configuration

| Property | Description |
| -------- | ----------- |
| Name | The name shown in the flow. |
| Input | The message property that holds the number. Default `payload`. |
| Process noise (R) | Default 0.01. |
| Measurement noise (Q) | Default 3. |
| Translator Input | Not used by this node. |

## Input and output

- **Input:** a message with a number in the **Input** property.
- **Output:** the same message, with the filtered value in `msg.payload`, rounded to 3 decimals.
- **`msg.reset`:** starts the filter again from scratch. Nothing is sent.

## Example

Import **Menu (☰) → Import → Examples → node-red-contrib-boolean-logic-ultimate → KalmanFilterUltimate**: click *Next sample* several times and compare *Raw* with *Filtered*. There is also a [video](https://youtu.be/uGNmaHyQpbc).

## Good to know

- Use one Kalman Filter per sensor: the node does not look at topics, so readings from two sensors would be mixed.
- The filtered value is always written to `msg.payload`, also when **Input** reads another property.
