'use strict';

const { expect } = require('chai');
const { helper } = require('./helpers');

const impulseNode = require('../boolean-logic-ultimate/ImpulseUltimate.js');

describe('ImpulseUltimate node', function () {
  this.timeout(5000);

  before((done) => { helper.startServer(done); });
  after((done) => { helper.stopServer(done); });
  afterEach(() => helper.unload());

  it('sends booleans, numbers, objects and texts with their own type', async () => {
    const flow = [
      { id: 'f1', type: 'tab', label: 'impulse' },
      {
        id: 'imp', type: 'ImpulseUltimate', z: 'f1', x: 100, y: 100, name: 'Garage',
        commandText: '// test\nsend:true\nsend:100\nsend:-2.5\nsend:{"level":3}\nsend:Hello\nsend:007\nsend:false',
        wires: [['out']],
      },
      { id: 'out', type: 'helper', z: 'f1', x: 300, y: 100 },
    ];
    await helper.load(impulseNode, flow);
    const imp = helper.getNode('imp');
    const out = helper.getNode('out');
    const received = [];
    const all = new Promise((resolve) => {
      out.on('input', (msg) => {
        received.push(msg);
        if (received.length === 7) resolve();
      });
    });
    imp.receive({ payload: true });
    await all;
    expect(received.map((m) => m.payload)).to.deep.equal([true, 100, -2.5, { level: 3 }, 'Hello', '007', false]);
    expect(received[0].topic).to.equal('Garage');
  });
});
