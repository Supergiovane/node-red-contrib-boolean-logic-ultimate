---
group: Logic and routing
description: The Comparator node for Node-RED compares the numbers of two topics (equal, not equal, greater, less) and sends true or false.
---

# Comparator

The Comparator node compares two numbers that arrive with two different topics, and sends `true` or `false`.

Typical uses: is the outdoor temperature higher than the indoor one? Is the solar production greater than the house consumption?

## How it works

1. You choose two topics, **Topic 1** and **Topic 2**, and an **Operation** between them.
2. The node stores the last number of each topic.
3. Once it knows both, every message it receives produces a result: `Topic 1 <operation> Topic 2`.

The result is the last incoming message, with `msg.payload` set to `true` or `false` and `msg.topic` set to the node's **Name**.

| Operation | `true` when |
| --------- | ----------- |
| `===` (equals) | Topic 1 equals Topic 2 |
| `!==` (not equals) | they differ |
| `>` | Topic 1 is greater than Topic 2 |
| `<` | Topic 1 is less than Topic 2 |
| `>=` | Topic 1 is greater than or equal to Topic 2 |
| `<=` | Topic 1 is less than or equal to Topic 2 |

## Configuration

| Property | Description |
| -------- | ----------- |
| Name | The name shown in the flow, and the `msg.topic` of the result. |
| Input | The message property that holds the number. Default `payload`. Numbers written as text, such as `"21.5"`, are converted. |
| Topic 1 | The topic of the first value (left of the operation). |
| Operation | One of the six comparisons above. |
| Topic 2 | The topic of the second value (right of the operation). |

## Input messages

| Message | Effect |
| ------- | ------ |
| `msg.topic` = Topic 1 or Topic 2, with a number | Stores the value, then compares if both are known. |
| `msg.reset` | Forgets both values. The node waits for both topics again. |

## Example

Import **Menu (☰) → Import → Examples → node-red-contrib-boolean-logic-ultimate → Comparator**: it checks whether `t1` is greater than `t2`. There is also a [video](https://youtu.be/fDRsQPu3bG4).

## Good to know

- Topics must match exactly, case included: `Outdoor` is not `outdoor`.
- Values that are not numbers are ignored without a result.
- A message without `msg.topic` is ignored; the status says so.
- Once both values are known, a numeric message with any other topic also sends a fresh result (with the stored values), without changing them.
- The values are not kept across a restart.
