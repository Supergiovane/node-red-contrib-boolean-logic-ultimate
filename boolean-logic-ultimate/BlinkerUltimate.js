module.exports = function (RED) {
	function BlinkerUltimate(config) {
		RED.nodes.createNode(this, config);
		var node = this;
		node.tBlinker = null;// Timer Blinker
		node.blinkfrequency = config.blinkfrequency === undefined ? 500 : Number(config.blinkfrequency);
		node.curPayload = false;
		node.isBlinking = false; // Is the timer running?
		node.stopbehaviorPIN1 = config.stopbehaviorPIN1 === undefined ? "0" : config.stopbehaviorPIN1;
		node.stopbehaviorPIN1 = node.stopbehaviorPIN1 == "0" ? false : true;
		node.stopbehaviorPIN2 = config.stopbehaviorPIN2 === undefined ? 0 : config.stopbehaviorPIN2;
		node.stopbehaviorPIN2 = node.stopbehaviorPIN2 == "0" ? false : true;
		node.topic = "";
		// Read-only publication to Cerebrum Ultimate (optional, named nodes only).
		try {
			require("./lib/cerebrum-logic.js").publishLogicNode(node, {
				kind: "blinker",
				meaning: "blinking: the outputs alternate; stopped: the blinker is off",
				read: () => (node.isBlinking ? "blinking" : "stopped")
			});
		} catch (error) { /* Cerebrum must never break the flow */ }

		function setNodeStatus({ fill, shape, text }) {
			let dDate = new Date();
			node.status({ fill: fill, shape: shape, text: text + " (" + dDate.getDate() + ", " + dDate.toLocaleTimeString() + ")" })
		}

		// 12/04/2021 Autostart blinker?
		if (config.initializewith !== undefined && config.initializewith === "1") {
			if (node.tBlinker !== null) clearInterval(node.tBlinker);
			node.tBlinker = setInterval(handleTimer, node.blinkfrequency); //  Start the timer that handles the queue of telegrams
			node.isBlinking = true;
			setNodeStatus({ fill: "green", shape: "dot", text: "-> Autostarted" });
		} else {
			setNodeStatus({ fill: "grey", shape: "ring", text: "|| Off" });
		}

		node.on('input', function (msg) {
			node.topic = msg.topic || "";

			if (msg.hasOwnProperty("interval")) {
				try {
					node.blinkfrequency = msg.interval;
					if (node.isBlinking) // 29/05/2020 If was blinking, restart the timer with the new interval
					{
						if (node.tBlinker !== null) clearInterval(node.tBlinker);
						node.tBlinker = setInterval(handleTimer, node.blinkfrequency); //  Start the timer that handles the queue of telegrams
					}
				} catch (error) {
					node.blinkfrequency = 500;
					setNodeStatus({ fill: "red", shape: "dot", text: "Invalid interval received" });
				}
			}

			const utils = require("./utils.js");
			let sPayload = utils.fetchFromObject(msg, config.payloadPropName || "payload");

			if (sPayload !== undefined) {
				// 20/12/2026 The default translation list (on/off, 1/0, "true"/"false"...) applies: before, a
				// text or a number always stopped the blinker. A value it cannot translate is ignored.
				const bValue = utils.ToBoolean(sPayload, null);
				if (bValue === undefined) {
					setNodeStatus({ fill: "red", shape: "dot", text: "Invalid input " + sPayload });
					return;
				}
				if (bValue === true) {
					if (node.tBlinker !== null) clearInterval(node.tBlinker);
					node.tBlinker = setInterval(handleTimer, node.blinkfrequency); //  Start the timer that handles the queue of telegrams
					node.isBlinking = true;
					setNodeStatus({ fill: "green", shape: "dot", text: "-> On" });
				} else {
					if (node.tBlinker !== null) clearInterval(node.tBlinker);
					node.isBlinking = false;
					setNodeStatus({ fill: "red", shape: "dot", text: "|| Off" });
					node.send([{ topic: node.topic, payload: node.stopbehaviorPIN1 }, { topic: node.topic, payload: node.stopbehaviorPIN2 }]);
					node.curPayload = node.stopbehaviorPIN1;
				}
			}

		});

		node.on('close', function (removed, done) {
			if (node.tBlinker !== null) clearInterval(node.tBlinker);
			node.isBlinking = false;
			node.send([{ topic: node.topic, payload: node.stopbehaviorPIN1 }, { topic: node.topic, payload: node.stopbehaviorPIN2 }]);
			node.curPayload = node.stopbehaviorPIN1;
			done();
		});


		function handleTimer() {
			node.curPayload = !node.curPayload;
			node.send([{ topic: node.topic, payload: node.curPayload }, { topic: node.topic, payload: !node.curPayload }]);
		}
	}


	RED.nodes.registerType("BlinkerUltimate", BlinkerUltimate);
}