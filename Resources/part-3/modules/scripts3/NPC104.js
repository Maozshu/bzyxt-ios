NPC104: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "52d15Ub8bBA5b2Q++6iRDVW", "NPC104");
var i, s = this && this.__extends || (i = function(t, e) {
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
}), n = this && this.__decorate || function(t, e, o, i) {
var s, n = arguments.length, r = n < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, o, i); else for (var a = t.length - 1; a >= 0; a--) (s = t[a]) && (r = (n < 3 ? s(r) : n > 3 ? s(e, o, r) : s(e, o)) || r);
return n > 3 && r && Object.defineProperty(e, o, r), r;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
var r = t("../../../scripts/gamescenes/objects/NormalNpc"), a = t("../../mgrs3/WuLinAssemblyMgr"), c = t("../../../scripts/gameconfigs/LangMgr"), p = cc._decorator.ccclass, l = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.winnerName = "";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
a.WuLinAssemblyMgr.registerAudience(this);
};
e.prototype.celebrate = function(t) {
this.winnerName = t;
this.scheduleOnce(this.popStr.bind(this), Math.floor(5 * Math.random()));
};
e.prototype.popStr = function() {
if (this.winnerName.length > 0) {
var t = [ 6011567, 6011568, 6011569 ], e = t[Math.floor(Math.random() * t.length)];
this.bubbleUI({
str: c.getText(e).replace(/\[1\]/, this.winnerName),
type: 3,
fightData: {
npcID: this._npcID
},
time: 5
});
}
};
return n([ p ], e);
}(r.NormalNpc);
o.default = l;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gamescenes/objects/NormalNpc": void 0,
"../../mgrs3/WuLinAssemblyMgr": "WuLinAssemblyMgr"
} ],