TransferPortalOnceTgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8881evfR0FLAIzJ7+Fs5IhQ", "TransferPortalOnceTgr");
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
o.TransferPortalOnceTgr = void 0;
var r = t("../../core/events/MessageCenter"), a = t("../../mgrs/GSceneMgr"), s = t("../../mgrs/StoryDialogMgr"), l = t("../../utils/EvName"), c = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.mapID = 0;
e.desPos = {
x: 0,
y: 0
};
e.storeID = 0;
return e;
}
e.prototype.action = function() {
var e = this;
t.prototype.action.call(this);
if (!this.triggered) {
this.triggered = !0;
r.MessageCenter.dispatch(l.EvName.STOP_PLAYER);
0 != this.storeID ? s.default.addDialogEvent(this.storeID, 0, function() {
a.GSceneMgr.go2Scene(e.mapID, cc.v3(e.desPos.x, e.desPos.y), !0);
}) : a.GSceneMgr.go2Scene(this.mapID, cc.v3(this.desPos.x, this.desPos.y), !0);
}
};
return e;
}(t("./SpecialEventTrigger").SpecialEventTrigger);
o.TransferPortalOnceTgr = c;
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../mgrs/GSceneMgr": "GSceneMgr",
"../../mgrs/StoryDialogMgr": "StoryDialogMgr",
"../../utils/EvName": "EvName",
"./SpecialEventTrigger": "SpecialEventTrigger"
} ],