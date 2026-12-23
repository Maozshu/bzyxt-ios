OverTimeEffect: [ function(t, e) {
"use strict";
cc._RF.push(e, "f4fbeeQTqNHA7yr5foYuT+W", "OverTimeEffect");
function o(t, e) {
for (var o = 0; o < e.length; o++) {
var i = e[o];
i.enumerable = i.enumerable || !1;
i.configurable = !0;
"value" in i && (i.writable = !0);
Object.defineProperty(t, i.key, i);
}
}
function i(t, e, i) {
e && o(t.prototype, e);
i && o(t, i);
Object.defineProperty(t, "prototype", {
writable: !1
});
return t;
}
function n(t, e) {
t.prototype = Object.create(e.prototype);
t.prototype.constructor = t;
r(t, e);
}
function r(t, e) {
return (r = Object.setPrototypeOf || function(t, e) {
t.__proto__ = e;
return t;
})(t, e);
}
var a = t("./OverlapEffect"), s = t("../ConfigMgr"), l = t("../battleinfo/RecordTypes"), c = t("../Flags"), p = function(t) {
n(e, t);
function e() {
var e;
(e = t.call(this) || this).interval = 0;
return e;
}
var o = e.prototype;
o.updateRounds = function() {
if (this.checkRoundCondition()) {
this.takeEffect();
this.showDes();
}
t.prototype.updateRounds.call(this);
};
o.checkRoundCondition = function() {
return (this.round + 1) % this.interval == 0;
};
o.takeEffect = function() {};
o.showDes = function() {
if (c.recordEnabled && 0 != s.getItem(this._id, "buff").EffectDes) {
var t = this.target.battleSystem;
t.dispatchRecord && t.dispatchRecord({
t: l.TIMEEF_TRIG,
d: [ this.target.battleID, this._id ]
});
}
};
i(e, [ {
key: "id",
get: function() {
return this._id;
},
set: function(t) {
this._id = t;
var e = s.getItem(this._id, "buff");
this.numRounds = e.round;
0 === e.diejia ? this.maxNumOverlap = 1 : this.maxNumOverlap = e.diejia;
this.interval = e.interval;
}
} ]);
return e;
}(a);
e.exports = p;
cc._RF.pop();
}, {
"../ConfigMgr": "ConfigMgr",
"../Flags": "Flags",
"../battleinfo/RecordTypes": "RecordTypes",
"./OverlapEffect": "OverlapEffect"
} ],