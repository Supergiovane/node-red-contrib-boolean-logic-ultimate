---
group: Logic and routing
description: The Boolean Logic node for Node-RED computes AND, OR and XOR of two or more inputs told apart by msg.topic, remembers them after a restart and understands Home Assistant states.
---

# Boolean Logic

The Boolean Logic node combines two or more true/false inputs and sends the result of **AND**, **OR** and **XOR** at the same time, one on each output. The inputs are told apart by their `msg.topic`: a motion sensor with topic `motion` and a twilight sensor with topic `dark` are two inputs.

Typical use: turn on the garden light only when there is motion **and** it is dark.

<img src="../img/bl1.png" alt="Boolean Logic node with two inputs: motion and darkness" width="60%">

## How it works

1. You set how many inputs the node expects (**Inputs count**, at least 2).
2. Each message stores its value under its topic. A message with a topic already seen replaces the previous value of that topic.
3. As soon as the node knows a value for every input, it computes the three results and sends them. From then on, every new message sends an updated result.

| Output | Result |
| ------ | ------ |
| 1 – AND | `true` when all inputs are true. |
| 2 – OR | `true` when at least one input is true. |
| 3 – XOR | `true` when exactly one input is true. |

You need NAND or NOR? Put an [Invert](invert.md) node after the AND or the OR output.

Each result is a copy of the last message received, with `msg.payload` set to the result, `msg.topic` set to the node's **Topic** and `msg.operation` set to `AND`, `OR` or `XOR`. Any other property of the incoming message travels along.

## Configuration

**Basic configuration** tab:

| Property | Description |
| -------- | ----------- |
| Inputs count | How many different topics the node waits for (2 or more). With 3, the node needs three different topics before it sends anything. |
| Input | The message property that holds the value. Default `payload`; for example `payload.value` reads `msg.payload.value`. |
| Name | The name shown in the flow. |
| Topic | The `msg.topic` of the results. Default `result`. |

**Advanced configuration** tab:

| Property | Description |
| -------- | ----------- |
| Filter output | **Output both 'true' and 'false' results** (default) sends every result. **Output only 'true' results** sends only the outputs whose result is `true`; the others stay silent. |
| Trigger mode | **All topics** (default) sends a result at every message. **Single topic** stores every message but sends a result only when the message comes from the topic you write in **Topic that start boolean logic evaluation**. Useful for a push button: the button decides *when*, the other inputs decide *what*. |
| If input states are undefined at boot | **Leave undefined** (default): the node stays silent until every input has arrived at least once. **Initialize all with False / True**: inputs that never arrived count as false (or true), so the node works from the first message. |
| Remember latest input values after reboot | When checked (default), the input values are saved to disk and reloaded when Node-RED restarts, so the node works at once after a reboot. Saving the node's settings in the editor clears the saved values. |
| Reject non boolean (true/false) input values | When checked, only real `true` and `false` are accepted; texts and numbers are ignored. When unchecked (default), they are converted with the translator. |
| Delay evaluation (ms) | Waits this long after the last message before computing and sending the result. Every new message restarts the wait. `0` (default) sends at once. Useful to wait until several sensors settle, or to turn a light on only when a room stays occupied for a while. |
| Translator Input | An optional [Translator](translator.md) with your own word list. Without it, `on`, `open`, `home`, `1`… count as true and `off`, `closed`, `not_home`, `0`… as false. |

## Input messages

| Message | Effect |
| ------- | ------ |
| `msg.topic` + value | Stores the value of that input. A message without `msg.topic` is ignored. |
| `msg.reset` | Forgets all stored input values. Any value works: the property only has to be there. |
| `msg.inputcount = 3` | Changes **Inputs count** at runtime. When you lower it, send `msg.reset` too, so old inputs do not count. |

A value that cannot be turned into true or false (for example `"maybe"` without a translator row for it) is ignored, and the status shows *Received invalid payload*.

## Example

<img src="../img/bl2.png" alt="Push button that switches on the stairs light only at night" width="60%">

A push button turns on the stairs light, but only at night. The node has 2 inputs, **Trigger mode** set to **Single topic** with topic `Pushbutton`, **Filter output** set to **only true**, and **If input states are undefined** set to **Initialize all with True**. The brightness sensor sends `IsNight` true or false at any time; only the button makes the node send, and only when the AND is true.

Import the ready flow from **Menu (☰) → Import → Examples → node-red-contrib-boolean-logic-ultimate → BooleanLogicUltimate**, or watch the [video](https://youtu.be/6En2WiWKsXM).

## Good to know

- **Each input needs its own topic.** Two sensors that both send `msg.topic = "sensor"` count as one input.
- **One topic too many resets the node.** If a new topic arrives when all inputs are already known (for example a third topic on a 2-input node), the node clears the stored values and the saved file, and starts over. The status shows *Reset due to unexpected new topic*.
- The status shows the progress (*Arrived topic 1 of 2*) and then the last results, for example *(AND)false (OR)true (XOR)true*.
- The saved values are in the `booleanlogicultimatepersist` folder of the Node-RED user directory, one file per node.
