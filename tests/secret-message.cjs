// Compatibility entry point for the two-person secret message tests.
const suite=require('./secret-pair.cjs');
module.exports=suite;
if(require.main===module)suite.standalone().catch(e=>{console.error(e);process.exitCode=1});
