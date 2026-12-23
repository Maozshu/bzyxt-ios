SuicideAction: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "87f44liy2dBz7cibXfRl8Jg", "SuicideAction");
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
o.SuicideAction = void 0;
var r = t("./ActionBase"), a = t("../../../gameconfigs/LangMgr"), s = function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.takeActions = function() {
for (var t = this.item[3], e = 0; e < t.length; ++e) {
var o = this.actorDic[t[e]];
o.bubbleUpLabel(a.getText(3771));
o.updateStatus(0, o.hpLmt, o.mp, o.sd);
}
return Promise.resolve();
};
return e;
}(r.ActionBase);
o.SuicideAction = s;
cc._RF.pop();
}, {
"../../../gameconfigs/LangMgr": "LangMgr",
"./ActionBase": "ActionBase"
} ],