ArrayUtils: [ function(t, e) {
"use strict";
cc._RF.push(e, "4223aUt4jdFcpQMfFWlveFK", "ArrayUtils");
var o = function() {
function t() {}
t.fastRemoveAt = function(t, e) {
if (e.length > 0) {
var o = e.length - 1;
if (t !== o) {
var i = e[o];
e[o] = e[t];
e[t] = i;
}
e.pop();
}
};
return t;
}();
e.exports = o;
cc._RF.pop();
}, {} ],