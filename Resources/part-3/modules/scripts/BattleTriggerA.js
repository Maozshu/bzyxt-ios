BattleTriggerA: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "58a70PvxZZDJIzDQ9SW534X", "BattleTriggerA");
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
o.BattleTriggerA = void 0;
var r = t("../../core/events/MessageCenter"), a = t("../../mgrs/BattleMgr"), s = t("../../mgrs/StoryDialogMgr"), l = t("../../models/vos/RoleBaseInfo"), c = t("../../utils/EvName"), p = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.plotID = 0;
e.npcID = 0;
e.chance = 0;
return e;
}
e.prototype.action = function() {
t.prototype.action.call(this);
if (100 * Math.random() < this.chance) {
var e = this;
s.default.addDialogEvent1(this.plotID, this.npcID, function() {
var t = {
npcSceneID: 1e4,
npcID: e.npcID,
npcData: l.RoleBaseInfo.setCurrentNpcData(e.npcID)
};
a.BattleMgr.startNpcFight(t);
});
r.MessageCenter.dispatch(c.EvName.STOP_PLAYER);
}
};
return e;
}(t("./SpecialEventTrigger").SpecialEventTrigger);
o.BattleTriggerA = p;
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../mgrs/BattleMgr": "BattleMgr",
"../../mgrs/StoryDialogMgr": "StoryDialogMgr",
"../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../utils/EvName": "EvName",
"./SpecialEventTrigger": "SpecialEventTrigger"
} ],