# node-red-contrib-boolean-logic-ultimate

[![Donate via PayPal](https://img.shields.io/badge/Donate-PayPal-blue.svg?style=flat-square)](https://www.paypal.me/techtoday)

# CHANGELOG

<p>
<b>Version 1.2.24</b> December 2026<br/>
- FIX: Impulse: <code>wait:</code> works again. Since 1.2.23 every <code>wait</code> row stopped the script with "ERROR: check the row wait:...".<br/>
</p>
<p>
<b>Version 1.2.23</b> December 2026<br/>
- DOCS: new documentation with one page per node, rewritten from the code, at <a href="https://www.maxsupervibe.com/docs/boolean-logic-ultimate/">www.maxsupervibe.com/docs/boolean-logic-ultimate</a>. Comparator and Min-Max Limiter are documented for the first time. The <i>Help online</i> link in each node's editor and the end of each node's help open its own page.<br/>
- FIX: Blinker now understands the default translation list: <code>on</code>, <code>1</code> and <code>"true"</code> start it, <code>off</code> and <code>0</code> stop it. Before, any value other than the boolean <code>true</code> stopped it. A value outside the list is now ignored.<br/>
- FIX: Impulse: <code>send:100</code> sends the number 100, no longer the text "100".<br/>
- FIX: Kalman Filter: the labels of the two fields were swapped. The field saved as R is now labelled <i>Process noise (R)</i> and the one saved as Q <i>Measurement noise (Q)</i>, as in kalmanjs. Settings and behaviour do not change.<br/>
- CHANGE: the example flows are now in English.<br/>
</p>
<p>
<b>Version 1.2.22</b> November 2026<br/>
- NEW: Cerebrum Ultimate integration. When Cerebrum Ultimate is installed in the same Node-RED, the named Interrupt Flow, Presence Simulator, Staircase Light, Blinker and Railway Switch nodes publish their state to it, read-only. MCP clients can read them through the Cerebrum MCP server. See the <a href="https://www.maxsupervibe.com/docs/cerebrum-ultimate/">Cerebrum Ultimate documentation</a>.<br/>
</p>
<p>
<b>Version 1.2.21</b> November 2026<br/>
- DOCS: README and documentation links now point to www.maxsupervibe.com.<br/>
- CHANGE: dependency updates (serialize-javascript, mocha, proxy-addr, i18next, node-red).<br/>
</p>
<p>
<b>Version 1.2.20</b> October 2026<br/>

- Math (SumUltimate): new <i>Delay</i> option (from No Delay up to 10 seconds), to emit a single result after the incoming values settle, instead of one result per incoming message. See issue #99.<br/>
- Math (SumUltimate): the node status now shows the number of topics used in the calculation.<br/>
- Math (SumUltimate): invalid or undefined input values no longer emit a message.<br/>
</p>

<p>
<b>Version 1.2.19</b> Sept 2026<br/>

- Blinker: The node sends now the input msg topic as well.<br/>

<p>
<b>Version 1.2.18</b> July 2026<br/>

- InjectUltimate: the default JSON output now uses <code>false</code> as payload.<br/>
- InjectUltimate: the UI topic and JSON topic now share the first six characters of the Node-RED-generated node ID.<br/>
- Updated the InjectUltimate automated test and importable example flow.<br/>
</p>

<p>
<b>Version 1.2.17</b> July 2026<br/>

- HysteresisUltimate: added permanent output control through <code>msg.permanentLockState</code>, supporting <code>lock</code>, <code>lockOn</code>, <code>lockOff</code> and <code>unlock</code>.<br/>
- HysteresisUltimate: control-topic configuration and diagnostics remain available while state output is locked.<br/>
- Updated the Hysteresis editor help, README documentation, automated tests and importable example flow.<br/>
- Reorganized the README with a clearer heading structure, installation instructions and a categorized node index.<br/>
</p>

<p>
<b>Version 1.2.16</b> July 2026<br/>

- DOCS: new Max Supervibe README banner and app-icon logo.<br/>
</p>

<p>
<b>Version 1.2.15</b> Juli 2026<br/>

- Fixed an issue in the Interrupt node, where the topic was set but the payload were undefined.<br/>
</p>

<p>
<b>Version 1.2.14</b> June 2026<br/>

- NEW: MinMaxLimiterUltimate node, constrains a numeric value between a min and a max (clamp/saturation), e.g. to keep a dimmable lamp away from its extreme values.<br/>
- Replaced all node icons with native Node-RED icons for consistent, properly centered rendering.<br/>
</p>

<p>
<b>Version 1.2.13</b> May 2026<br/>

- BooleanLogicUltimate: renamed the editor field label from "Evaluate" to "Input".<br/>
- Updated BooleanLogic help and README terminology to match the new label.<br/>
</p>

<p>
<b>Version 1.2.12</b> May 2026<br/>

- Renamed editor label from "With Input" to "Input" for clearer wording across affected nodes.<br/>
- Updated the related node help sections and README terminology accordingly.<br/>
</p>

<p>
<b>Version 1.2.11</b> April 2026<br/>

- DebouncerUltimate: simplified the node to a single output, with clearer editor labels for non-technical users.<br/>
- Updated Debouncer help and README, adding a dedicated explanatory image.<br/>
</p>

<p>
<b>Version 1.2.10</b> April 2026<br/>

- NEW: DebouncerUltimate node for dedicated debounce flows with trailing/leading/both emission modes.<br/>
- Updated README, examples and tests accordingly.<br/>
</p>

<p>
<b>Version 1.2.9</b> April 2026<br/>

- NEW: Hysteresis node and aligned package registration/examples docs accordingly.<br/>
</p>

<p>
<b>Version 1.2.8</b> January 2026<br/>
- Added youtube videos for the missing nodes and the relative links to the UI<br/>
</p>

<p>
<b>Version 1.2.6</b> January 2026<br/>
- Kalman Filter: added youtube sample and fixed a wrong link.</br>
</p>

<p>
<b>Version 1.2.5</b> January 2026<br/>
- RailwaySwitchUltimate: configurable output pins (1..10) using Node-RED standard <code>outputs</code> property + migration from legacy <code>outputCount</code> (fixes editor placement issue).<br/>
- Updated README and examples accordingly.</br>
</p>

<p>
<b>Version 1.2.4</b> January 2026<br/>
- Added sample flows in the "example" folder. Just import it via the "import" menu of node-red</br>
</p>

<p>
<b>Version 1.2.3</b> November 2025<br/>
- Impulse node allows now to send JSON as payload. Grazie Waldmensch1 !!</br>
</p>

<p>
<b>Version 1.2.2</b> September 2025<br/>
- KalmanFilterUltimate: renamed configuration fields for R/Q parameters to measurement/process noise to avoid reserved-property conflicts.</br>
</p>

<p>
<b>Version 1.2.1</b> September 2025<br/>
- NEW: PresenceSimulatorUltimate to replay configurable message sequences and simulate occupancy.<br/>
- NEW: StaircaseLightUltimate to manage staircase lighting timers with pre-off warnings.<br/>
- NEW: RateLimiterUltimate node with debounce, throttle and window modes.<br/>
- Added shared helper for consistent status/timer handling across ultimate nodes.</br>
</p>

<p>
<b>Version 1.1.27</b> July 2025<br/>
- Status node: UI correction. </br>
</p>
<p>
<b>Version 1.1.26</b> July 2025<br/>
- Interruptflow node: fixed non functional msg.play. </br>
</p>
<p>
<b>Version 1.1.25</b> January 2025<br/>
- BREAKING CHANGE<br/>
- BREAKING CHANGE<br/>
- BREAKING CHANGE<br/>
- Numerical values are now evaluated as string values and translated like any other word in translation table. That means, 1 and numbers major than 1 are not equal to true anymore, and 0 is not equal to false anymore. If you input numerical values as boolean (bad attitude), please fix your flows by change it to boolean.</br>
- BREAKING CHANGE<br/>
- BREAKING CHANGE<br/>
- BREAKING CHANGE<br/>

</p>
<p>
<b>Version 1.1.24</b> January 2025<br/>
- Translator node. added js evaluation of the values. For example "{{value>=50}}:true".</br>
</p>
<p>
<b>Version 1.1.23</b> December 2024<br/>
- Math node. fixed multiply by zero issue.</br>
</p>
<p>
<b>Version 1.1.22</b> November 2024<br/>
- Kalman Filter node: added filter's reset by issuing meg.reset=true.</br>
</p>
<p>
<b>Version 1.1.21</b> November 2024<br/>
- Kalman Filter node: rounded the output paylad to three decimals.</br>
</p>
<p>
<b>Version 1.1.20</b> November 2024<br/>
- NEW: Kalman Filter node.</br>
</p>
<p>
<b>Version 1.1.19</b> October 2024<br/>
- Maintenance release.</br>
</p>
<p>
<b>Version 1.1.18</b> September 2024<br/>
- Impulse node: changed the STOP procedure.</br>
</p>
<p>
<b>Version 1.1.17</b> September 2024<br/>
- Railway Switcher: fixed an issue caused by fixing an issue for backward compatibility of true/false input msg. The node was emitting 0 and 1 instead of true and false</br>
</p>
<p>
<b>Version 1.1.16</b> August 2024<br/>
- Railway Switcher: fixed an issue for backward compatibility of true/false input msg.</br>
</p>
<p>
<b>Version 1.1.15</b> August 2024<br/>
- Railway Switcher: now you can choose between 5 different output instead of 2.</br>
</p>
<p>
<b>Version 1.1.14</b> Mai 2024<br/>
- FIX: inject node: fixed an error in JSON.parse.</br>
</p>
<p>
<b>Version 1.1.12</b> Mai 2024<br/>
- FIX: inject node: fixed the empty JSON for old injectUltimate nodes.</br>
</p>
<p>
<b>Version 1.1.11</b> Mai 2024<br/>
- NEW: inject node now can inject a JSON as well.</br>
</p>
<p>
<b>Version 1.1.9</b> Mai 2024<br/>
- Added samples and better description of the Math's node (in particular, to the subract function).</br>
</p>
<p>
<b>Version 1.1.8</b> Mai 2024<br/>
- FIX Comparator node: fixed wrong results using minor and major comparator.</br>
</p>
<p>
<b>Version 1.1.7</b> April 2024<br/>
- Math node: <b>BREAKING CHANGE</b>: in SUBTRACT mode, now you must set a msg.topic to start subtracting from.</br>
</p>
<p>
<b>Version 1.1.5</b> April 2024<br/>
- Math node: fixed an issue with the "subtract" operator. See contestual help in the node-red help tab.</br>
</p>
<p>
<b>Version 1.1.3</b> March 2024<br/>
- Comparator node: NEW: you can now reset both input values to *undefined*, by sending **msg.reset = true**.</br>
</p>
<p>
<b>Version 1.1.2</b> January 2024<br/>
- NEW: added "normal" and "violated" as default accepted inputs, for compatibility with Home Assistant.</br>
</p>
<p>
<b>Version 1.1.1</b> October 2023<br/>
- Math node: FIX: fixed "measurement" and "average" not showing correct results when using the "subtract" option. Thanks to @VanillaFord</br>
</p>
<p>
<b>Version 1.1.0</b> September 2023<br/>
- NEW: Translator config node. Each boolean logic node can now translate the input payload to a boolean value. For example, you can add "done:true" to the translation table, to convert the input payload "done", to a boolean <i>TRUE</> value.</br>
</p>
<p>
<b>Version 1.0.63</b> September 2023<br/>
- NEW: Comparator node. Compare the values from 2 input messages.</br>
</p>
<p>
<b>Version 1.0.62</b> August 2023<br/>
- Math node: added "subtract option".</br>
</p>
<p>
<b>Version 1.0.61</b> Juli 2023<br/>
- Standardization of the help, based on Node-Red directives.</br>
- Updated the README</br>
</p>
<p>
<b>Version 1.0.60</b> March 2023<br/>
- FIX: Fixed some little issues to the Railways Node and fixed the youtube video not having audio https://youtu.be/iPVyiwDIUMg. 
</p>
<p>
<b>Version 1.0.59</b> January 2023<br/>
- NEW: added msg.gatecount property, to dinamically change the gate input count.</br>
- Updated the README</br>
</p>
<p>
<b>Version 1.0.58</b> December 2022<br/>
- NEW: added string conversion from "home", "not_home" to boolean.</br>
- Updated the README</br>
</p>
<p>
<b>Version 1.0.57</b> September 2022<br/>
- Added node help in the node-red help tab.</br>
</p>
<p>
<b>Version 1.0.56</b> August 2022<br/>
- NEW: added string conversion from "true", "false", "0", "1", "close" to boolean.</br>
- Updated the README</br>
</p>
<p>
<b>Version 1.0.55</b> July 2022<br/>
- NEW: you can now specify the input property name from witch the node picks up the payload.</br>
- NEW: added more Homeassistant string compatibility values.</br>
- Updated the README</br>
</p>
<p>
<b>Version 1.0.53</b> June 2022<br/>
- NEW: Math Ultimate. The old "Sum" node, now has become a math node, you can peform multipication other than sum.</br>
- Updated README with samples of Math node.
</p>
<p>
<b>Version 1.0.52</b> Mai 2022<br/>
- NEW: Railway Switcher Ultimate: new node to switch the input message to an output pin (https://youtu.be/iPVyiwDIUMg).</br>
- Updated README with samples of Railway Switch node.
</p>
<p>
<b>Version 1.0.51</b> February 2022<br/>
- Blinker Ultimate: fixed minor problem with an orphan timer.</br>
- Better scoping of some vars, to leave the memory garbace collector to get rid of unused references.</br>
</p>
<p>
<b>Version 1.0.50</b> February 2022<br/>
- NEW: Added Youtube example for each node. You can find the link in the config window of each one and hede the playlist https://youtube.com/playlist?list=PL9Yh1bjbLAYoRH4IyQB7EL5srHAihiKpy.</br>
</p>
<p>
<b>Version 1.0.48</b> February 2022<br/>
- NEW: TOGGLE node: Simple toggle node.</br>
</p>
<p>
<b>Version 1.0.48</b> February 2022<br/>
- NEW: SUM node: this new node makes sum, average and measurement count.</br>
</p>
<p>
<b>Version 1.0.47</b> February 2022<br/>
- NEW: Interrupt Flow: the node now stores the last message, even if in the "stop" state.</br>
</p>
<p>
<b>Version 1.0.46</b> February 2022<br/>
- NEW: Interrupt Flow: msg.reset will delete the stored message.</br>
- Updated the README file with samples.</br>
</p>
<p>
<b>Version 1.0.45</b> February 2022<br/>
- NEW: Interrupt Flow: Now you can auto-toggle the startup behavior selection (to stop or to pass telegrams) after some pre-defined delays.</br>
- Updated the README file with samples.</br>
</p>
<p>
<b>Version 1.0.44</b> February 2022<br/>
- Boolean Logic Ultimate: Added the "d" indication, in the node's name, when the delay option is enabled.</br>
- Boolean Logic Ultimate: Refined the UI.</br>
</p>
<p>
<b>Version 1.0.41</b> January 2022<br/>
- Boolean Logic Ultimate: UI optimization and remove warning triangle if the delay is not set.</br>
</p>
<p>
<b>Version 1.0.40</b> January 2022<br/>
- NEW: Boolean Logic Ultimate: Delay option added. See the readme on gitHub.</br>
</p>
<p>
<b>Version 1.0.39</b> November 2021<br/>
- FIX a possible issue when msg.payload is numeric.</br>
</p>
<p>
<b>Version 1.0.38</b> November 2021<br/>
- All nodes does accept "on" and "off" as input, converting it in "true" and "false" values (Homeassistant friendly).</br>
</p>
<p>
<b>Version 1.0.36</b> November 2021<br/>
- ImpulseUltimate: NEW: added <b>restart</b> command, to restart the sequence from scratch.</br>
</p>
<p>
<b>Version 1.0.35</b> November 2021<br/>
- Filterultimate and Invertultimate: added others checks to avoid processing invalid/non boolean convertible payloads and notify it in the node status.</br>
</p>
<p>
<b>Version 1.0.34</b> August 2021<br/>
- NEW: Impulse node: you run issue a sequence of commands to, for example, open a garage door with a timed impulse, or switch speed of a fan requiring pulsed commands. Check the gitHub home for sample and explanation.</br>
</p>
<p>
<b>Version 1.0.32</b> August 2021<br/>
- Interruptflow ultimate: fixed an issue involving messages without topic.</br>
</p>
<p>
<b>Version 1.0.31</b> August 2021<br/>
- NEW: Boolean-Logic-Ulimate can now strict filter for input payload, by accepting only boolean true/false values. If the option is not enabled, the node will continue to try to transform the input payload to a suitable boolean value.</br>
</p>
<p>
<b>Version 1.0.29</b> May 2021<br/>
- NEW: StatusUltimate node: show the status of the passing-through message.</br>
</p>
<p>
<b>Version 1.0.28</b> May 2021<br/>
- Fixed some hiccups in checking if a msg.payload is boolean.</br>
</p>
<p>
<b>Version 1.0.27</b> April 2021<br/>
- Boolean Logic Ultimate: msg.reset = true now resets all inputs.</br>
- Update the help in the README to reflect the changes.</br>
</p>
<p>
<b>Version 1.0.26</b> April 2021<br/>
- NEW: Interrupt Flow: now you can choose the default state at start, between true (allow telegrams flow) and false (block telegrams flow).</br>
- Blinker: fixed bug in default dropdownbox selection whenever the node was dropped on the flow.</br>
- NEW: Blinker: added autostart option.</br>
</p>
<p>
<b>Version 1.0.25</b> February 2021<br/>
- BlinkerUltimate: added second output pin that emits an inverted payload.</br>
- BlinkerUltimate: Now you can select to send true or false on both pins once the blinker has been stopped.</br>
</p>
<p>
<b>Version 1.0.24</b> January 2021<br/>
- Maintenance release: added help links in the property windows and renamed the first property to be more clear.</br>
</p>
<p>
<b>Version 1.0.23</b> November 2020<br/>
- BUGFIX: Inject Node was not retaining the topic value you set. Fixed.</br>
- Inject Node: clearer status indication.
</p>
<p>
<b>Version 1.0.22</b> October 2020<br/>
- Changed the way to handle the presistent states. This allow the node to correctly save the states in non standard node-red installations (docker, home-assistant plugin etc). Thanks @Botched1 for raising the issue.</br>
- Automatic migration of persistens states from the old to the new path.</br>
- Moved the inject node in the "common" node-red group.
</p>
<p>
<b>Version 1.0.20</b> August 2020<br/>
- NEW: Inject Node. The pourpose of this node is to speed up the testing of you flow, by issuing true/false command by pushbutton on the node itself. This node is simpler as the default node-red inject node.</br>
</p>
<p>
<b>Version 1.0.19</b> August 2020<br/>
- NEW: Simple Output node. The pourpose of this node is to send a message with payload TRUE on the first pin and FALSE on second pin, independently from the msg input.</br>
</p>
<p>
<b>Version 1.0.18</b> August 2020<br/>
- Boolean Logic: warn user if either topic or payload are not set. You must always set a topic and payload.</br>
</p>
<p>
<b>Version 1.0.17</b> June 2020<br/>
- Interruptflowultimete: State save/replay. Msg.play = true sends the current payload See the README on github for an example.</br>
</p>
<p>
<b>Version 1.0.16</b> May 2020<br/>
- BlinkerUltimate: if you set the interval while the blinker is running, yet the new interval is applied immediately.</br>
</p>
<p>
<b>Version 1.0.15</b> May 2020<br/>
- Adjusted status of Boolean Logic Ultimate. Replaced the text "null", with --- for better understanding.</br>
</p>
<p>
<b>Version 1.0.14</b><br/>
- NEW: added blinker node. Thanks to @Marco for the suggestion.</br>
</p>
<p>
<b>Version 1.0.12</b><br/>
- Boolean Logic, FilterUltimate and InvertUltimate now output the entire message input, replacing only topic and payload.</br>
</p>
<p>
<p>
<b>Version 1.0.11</b><br/>
- Enhanced help.</br>
</p>
<p>
<b>Version 1.0.10</b><br/>
- Fix a possible issue in the "Interrupt Flow", if the trigger topic contains special characters.</br>
</p>
<p>
<b>Version 1.0.9</b><br/>
- Added "Interrupt Flow" node. Whenever the node receives a payload = false from a specific topic, it stops output messages to the flow. As soon it receives payload = true from this topic, the output messages start to flow out again.</br>
</p>
<p>
<b>Version 1.0.8</b><br/>
- Updated Help
</p>
<p>
<b>Version 1.0.7</b><br/>
- Node node shows "f" when "filter true" is selected and "t" (triggername) when "trigger only by single topic" is selected.<br/>
</p>
<p>
<b>Version 1.0.6</b><br/>
- Stripped out the date/time in node status<br/>
</p>
<p>
<b>Version 1.0.5</b><br/>
- Added the Last value change date/time in the status.<br/>
- Correction in the in-line help<br/>
- Better format of the README.md<br/>
</p>
<p>
<b>Version 1.0.4</b><br/>
- Added the option to initialize the undefined inputs with true or false. Thanks to this, the node is immediately operative (will not wait until all topis arrives).<br/>
</p>
<p>
<b>Version 1.0.3</b><br/>
- Node status: cosmetic adjustments<br/>
</p>
<p>
<b>Version 1.0.2</b><br/>
- Added "trigger mode" option (fixed UI glitch)<br/>
</p>
<p>
<b>Version 1.0.1</b><br/>
- Added "trigger mode" option<br/>
</p>
<p>
<b>Version 1.0.0</b><br/>
- Added Filter node<br/>
</p>
<p>
<b>Version 0.0.8</b><br/>
- Delete persistent states when a new unexpected topic arrrives<br/>
- Better status representation<br/>
- Better and clearer configuration UI <br/>
</p>
<p>
<b>Version 0.0.7</b><br/>
- Fixed decimal error in the "Invert" node.<br/>
</p>
<p>
<b>Version 0.0.6</b><br/>
- Fixed crappy "Invert" node.<br/>
</p>
<p>
<b>Version 0.0.5</b><br/>
- Bypass persistency if node-red user hasn't permissions to write to the filesystem.<br/>
</p>
<p>
<b>Version 0.0.4</b><br/>
- Fixed conflict issue if you have the old boolean logic installed<br/>
</p>
<p>
<b>Version 0.0.3</b><br/>
- Fixed status display<br/>
</p>
<p>
<b>Version 0.0.2</b><br/>
- Fixed persistent state deletion upon node update/delete<br/>
</p>
<p>
<b>Version 0.0.1</b><br/>
- Initial release<br/>
</p>
