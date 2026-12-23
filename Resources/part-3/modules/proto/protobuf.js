protobuf: [ function(require, module, exports) {
(function(global) {
"use strict";
cc._RF.push(module, "4f751l1h0BK+rPJbqzB26VJ", "protobuf");
(function(undefined) {
(function(e, r) {
var a = function a(o) {
var t = r[o];
t || e[o][0].call(t = r[o] = {
exports: {}
}, a, t, t.exports);
return t.exports;
}(19);
a.util.global.protobuf = a;
"function" == typeof define && define.amd && define([ "long" ], function(e) {
if (e && e.isLong) {
a.util.Long = e;
a.configure();
}
return a;
});
"object" == typeof module && module && module.exports && (module.exports = a);
})({