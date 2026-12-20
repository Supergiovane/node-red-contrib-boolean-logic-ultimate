'use strict';

const { expect } = require('chai');
const { helper } = require('./helpers');

const blinkerNode = require('../boolean-logic-ultimate/BlinkerUltimate.js');

const flow = [
  { id: 'f1', type: 'tab', label: 'blinker' },
  { id: 'blink', type: 'BlinkerUltimate', z: 'f1', x: 100, y: 100, blinkfrequency: '40', wires: [['out1'], ['out2']] },
  { id: 'out1', type: 'helper', z: 'f1', x: 300, y: 100 },
  { id: 'out2', type: 'helper', z: 'f1', x: 300, y: 140 },
];

describe('BlinkerUltimate node', function () {
  this.timeout(5000);

  before((done) => { helper.startServer(done); });
  after((done) => { helper.stopServer(done); });
  afterEach(() => helper.unload());

  for (const value of [true, 'on', 1, 'true']) {
    it(`starts blinking with ${JSON.stringify(value)}`, async () => {
      await helper.load(blinkerNode, flow);
      const blink = helper.getNode('blink');
      const out1 = helper.getNode('out1');
      const first = new Promise((resolve) => out1.once('input', resolve));
      blink.receive({ payload: value });
      const msg = await first;
      expect(blink.isBlinking).to.equal(true);
      expect(msg.payload).to.equal(true);
    });
  }

  for (const value of [false, 'off', 0]) {
    it(`stops blinking with ${JSON.stringify(value)} and sends the stop values`, async () => {
      await helper.load(blinkerNode, flow);
      const blink = helper.getNode('blink');
      const out2 = helper.getNode('out2');
      blink.receive({ payload: true });
      const stop = new Promise((resolve) => {
        const timer = setTimeout(() => {
          out2.on('input', (msg) => { if (!blink.isBlinking) resolve(msg); });
          blink.receive({ payload: value });
        }, 100);
        timer.unref?.();
      });
      const msg = await stop;
      expect(blink.isBlinking).to.equal(false);
      expect(msg.payload).to.equal(false);
    });
  }

  it('ignores a value it cannot translate', async () => {
    await helper.load(blinkerNode, flow);
    const blink = helper.getNode('blink');
    blink.receive({ payload: true });
    blink.receive({ payload: 'maybe' });
    expect(blink.isBlinking).to.equal(true);
  });
});
