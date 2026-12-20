---
group: Values and numbers
description: The Math node for Node-RED sums, multiplies or subtracts the latest values of several topics, and also gives their average and count.
---

# Math

The Math node keeps the latest number of each topic and computes their **sum**, **product** or **difference** every time one of them changes. It also gives the average and how many values were used.

Typical uses: the total power of several meters; the energy cost (kWh × price); the power left over (production − consumption).

<img src="../img/sum.png" alt="Math node multiplying the washing machine's energy by the cost per kWh" width="60%">

## How it works

Each value must arrive with its own `msg.topic`. The node remembers the last value of every topic; a new value with a known topic replaces the old one. After each message it computes the result on all the stored values and sends it.

| Operation | Result |
| --------- | ------ |
| Sum | All the values added together. |
| Multiply | All the values multiplied together. |
| Subtract | The value of the **Subtract from** topic, minus all the others. |

The output is the last incoming message with these properties set:

```javascript
{
  payload: 30,      // the result
  average: 15,      // the result divided by the number of values
  measurements: 2,  // how many values were used
  topic: "MyMath"   // the node's Topic, or the incoming topic if Topic is empty
}
```

## Configuration

| Property | Description |
| -------- | ----------- |
| Topic | The `msg.topic` of the result, also shown as the node's name. Empty: the result keeps the topic of the last message. |
| Input | The message property that holds the number. Default `payload`. Numeric texts such as `"12.5"` are accepted. |
| Operation | Sum (default), Multiply or Subtract. |
| Subtract from | Subtract only: the topic of the starting value. For example, write `production` if the solar production arrives with `msg.topic = "production"`. Until that topic arrives, nothing is sent. |
| Delay | Waits from 50 ms to 10 seconds after the last message, then sends one result. Every new message restarts the wait, so values that arrive almost together produce a single, up-to-date result. Default **No Delay**: a result at every message. |

## Input messages

| Message | Effect |
| ------- | ------ |
| `msg.topic` + number | Stores the value of that topic and computes. |
| `msg.reset` | Forgets all the values and cancels a waiting result. Any value works. |

## Example

Import **Menu (☰) → Import → Examples → node-red-contrib-boolean-logic-ultimate → SumUltimate**: a sum and a subtraction from `startNumber`. There is also a [video](https://youtu.be/jLIbQgmRzuc).

## Good to know

- **Check the status.** It shows the operation, the last result and how many topics are in the calculation, for example *sum 6 (topics 3)*. If the count is higher than you expect, an unwanted topic has slipped in: send `msg.reset`.
- Messages without a topic, or whose value is not a number, are ignored, and the status says why.
- In the palette the node is called **Math**; in the flow files its type is `SumUltimate`.
- The values are not kept across a restart.
