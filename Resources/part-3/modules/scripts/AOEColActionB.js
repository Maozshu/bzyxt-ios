AOEColActionB: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "20259Im9f9O0pY2C0Rjdh7n", "AOEColActionB");
var i, n = this && this.__extends || (i = function(t, e) {
return (i = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && (t[o] = e[o]);
})(t, e);
}, function(t, e) {
i(t, e);
function o() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (o.prototype = e.prototype, new o());
});
Object.defineProperty(o, "__esModule", {
value: !0
});
o.AOEColActionB = void 0;
var r = function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.getTargetGrid = function() {
if (4 == this.featData.Move) {
var t = this.targets[0][0], e = this.actorDic[t];
return e.gridY < 5 ? cc.v2(3.5, 1.5) : cc.v2(1.5, e.gridY - .5);
}
return null;
};
return e;
}(t("./AOEActionBase").AOEActionBase);
o.AOEColActionB = r;
cc._RF.pop();
}, {
"./AOEActionBase": "AOEActionBase"
} ],