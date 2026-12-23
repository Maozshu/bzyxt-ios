RogueBackTrigger: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "5017cfGvgxFap7KSql3N3S4", "RogueBackTrigger");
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
o.RogueBackTrigger = void 0;
var r = t("../../mgrs/GSceneMgr"), a = t("./EventTrigger"), s = t("../../gameconfigs/CFMgr"), l = function(e) {
n(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.mapID = 0;
t.task = null;
return t;
}
o.prototype.execute = function() {
9 == s.getItem(r.GSceneMgr.getCurSceneID(), "map").type1 && Promise.resolve().then(function() {
return t("../../../scripts3/mgrs3/RogueMgr");
}).then(function(t) {
t.RogueMgr.enterMap();
});
};
return o;
}(a.EventTrigger);
o.RogueBackTrigger = l;
cc._RF.pop();
}, {
"../../../scripts3/mgrs3/RogueMgr": void 0,
"../../gameconfigs/CFMgr": "CFMgr",
"../../mgrs/GSceneMgr": "GSceneMgr",
"./EventTrigger": "EventTrigger"
} ],