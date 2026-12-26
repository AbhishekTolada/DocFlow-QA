const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
const engine=html.match(/<script id="engine">([\s\S]*?)<\/script>/)[1];
const context=vm.createContext({});vm.runInContext(engine,context);
const test=(expr)=>vm.runInContext(expr,context);
assert.equal(test('parseDocument(SAMPLE_CLEAN).extracted'),6);
assert.equal(test('parseDocument(SAMPLE_CLEAN).issues.length'),0);
assert.equal(test('parseDocument(SAMPLE_CLEAN).fields.total.value'),14750);
assert.equal(test('parseDocument(SAMPLE_BAD).issues.length'),2);
assert.equal(test('parseDocument(SAMPLE_BAD).fields.invoiceDate.value'),null);
assert.equal(test('parseDocument("").issues.length'),6);
assert.equal(test('parseDocument(SAMPLE_CLEAN+"\\nTotal: 2000").issues[0]'),'Conflicting values found for total.');
assert.equal(test('dateISO("29/02/2024")'),'2024-02-29');
assert.equal(test('dateISO("29/02/2025")'),null);
assert.equal(test('parseDocument(SAMPLE_CLEAN).fields.vendor.evidence'),'Vendor: Example Components Ltd');
console.log('10 assertions passed: field extraction, validation, conflicts, blanks, dates, evidence.');

