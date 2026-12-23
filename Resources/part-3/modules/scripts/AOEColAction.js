AOEColAction: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "2750atJDKxN0LcatxHFmkYL", "AOEColAction");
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
o.AOEColAction = void 0;
var r = function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.getTargetGrid = function() {
if (4 == this.featData.Move) {
var t = this.targets[0][0], e = this.actorDic[t];
return cc.v2(e.gridX, this.performer.gridY > 5 ? 8.5 : 1.5);
}
var o = this.findNearestTarget();
return o ? cc.v2(o.gridX, o.gridY) : null;
};
e.prototype.findNearestTarget = function() {
for (var t = null, e = 30, o = 0; o < this.targets.length; ++o) {
var i = this.targets[o][0], n = this.actorDic[i], r = Math.abs(n.gridY - this.performer.gridY);
if (r < e) {
e = r;
t = n;
}
}
return t;
};
return e;
}(t("./AOEActionBase").AOEActionBase);
o.AOEColAction = r;
cc._RF.pop();
}, {
"./AOEActionBase": "AOEActionBase"
} ],