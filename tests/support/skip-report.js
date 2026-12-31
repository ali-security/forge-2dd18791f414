/**
 * Records every skipped test together with the reason it was skipped and
 * prints the list at the end of the run, so the build log names each skip
 * (mocha/karma otherwise print only a pending count).
 */
var SKIPPED = [];

function _title(ctx) {
  var runnable = ctx._runnable || ctx.test;
  if(!runnable) {
    return '(unknown test)';
  }
  if(runnable.type === 'hook' && runnable.parent) {
    return runnable.parent.fullTitle() + ' (all tests in suite)';
  }
  return runnable.fullTitle();
}

function skip(ctx, reason) {
  var entry = _title(ctx) + ': ' + reason;
  SKIPPED.push(entry);
  console.log('SKIPPED ' + entry);
  ctx.skip();
}

if(typeof after === 'function') {
  after(function() {
    console.log('Skipped tests (' + SKIPPED.length + '):');
    for(var i = 0; i < SKIPPED.length; ++i) {
      console.log('  SKIPPED ' + SKIPPED[i]);
    }
  });
}

module.exports = {skip: skip};
