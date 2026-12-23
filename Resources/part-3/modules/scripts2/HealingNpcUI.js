HealingNpcUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ddc36kLCHRB05igZTlXM90T", "HealingNpcUI");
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
o.HealingNpcUI = void 0;
var r = t("../../../../scripts/gameconfigs/CFMgr"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/core/events/MessageCenter"), l = t("../../../../scripts/mgrs/TimeMgr"), p = t("../../../../scripts/models/UserModel"), h = t("../../../../scripts/models/WorldChatModel"), d = t("../../../../scripts/utils/EvName"), u = t("../../../../scripts/models/NpcDeadModel"), g = t("../../../../scripts/gui/uicomponents/UIComponent"), f = t("../../../../scripts/models/InventoryDB"), m = cc._decorator.ccclass, v = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "skillsUI/HealingNpcUI";
e.sitSp = null;
e.labeldes = null;
e.labelInfo = null;
e.labelNum = null;
e.progressBar = null;
e.progress = null;
e.cancelBtn = null;
e.spineNode = null;
e.currentTime = 0;
e.npcId = 0;
e.endTime = 0;
e.startTime = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.labeldes = this.getPathByNode("Bg/Labeldes");
this.labeldes.active = !0;
this.labelInfo = this.getPathByNode("Bg/LabelInfo");
this.labelInfo.active = !0;
this.labelNum = this.getPathByNode("Bg/LabelNum");
this.labelNum.active = !0;
this.progressBar = this.getPathByNode("Bg/ProgressBar");
this.progress = this.getPathByNode("Bg/ProgressBar/bar");
this.progressBar.active = !1;
this.cancelBtn = this.getPathByNode("Bg/CancelButton");
this.cancelBtn.active = !0;
this.cancelBtn.getComponentInChildren(cc.Label).string = a.getText(33);
this.addButtonListen(this.cancelBtn, this, this.onClick);
this.sitSp = this.getPathByNode("Bg/sit_woman");
this.spineNode = this.getPathByNode("Bg/spineNode");
};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(d.EvName.ON_HOOK_BG_UI_CALL_BACK, this.onHookBgUICallBack, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(d.EvName.ON_HOOK_BG_UI_CALL_BACK, this.onHookBgUICallBack, this);
};
e.prototype.start = function() {
this.npcId = this.data.id;
this.startTime = this.data.beginTime;
this.endTime = this.data.endTime;
var t = r.getItem(this.npcId, "npc"), e = "heal_0";
1 == t.sex ? e = "heal_1" : 4 == t.sex && (e = this.npcId + "_heal");
this.setSpriteFrame(this.sitSp, "ui/onhook/" + e);
var o = l.TimeMgr.getSTimestamp();
this.currentTime = Math.floor(this.endTime - this.startTime - (o - this.startTime));
this.labelNum.getComponent(cc.Label).string = f.InventoryDB.getDurationTime(this.currentTime);
this.labelInfo.getComponent(cc.Label).string = a.getText("847").replace(/\[1\]/, a.getText(t.NpcName));
this.labeldes.getComponent(cc.Label).string = a.getText(848);
this.labeldes.setPosition(cc.v3(0, 393, 0));
this.progressBar.active = !0;
this.updateMpView(this.currentTime);
};
e.prototype.onClick = function() {
h.WorldChatModel.openChatUI();
};
e.prototype.onHookBgUICallBack = function() {
u.NpcDeadModel.reqEndHealNpc(2);
c.MessageCenter.dispatch(d.EvName.ON_HOOK_BG_CLOSE);
};
e.prototype.updateMpView = function(t) {
var e = 60 * r.getConstByID(53), o = r.getConstByID(42), i = Math.floor(p.UserModel.entity.mp.limit), s = u.NpcDeadModel.calculationNpcHp(this.npcId), n = s > i ? 1 : s / i, a = Math.floor(Math.floor(e * o * n)), c = Math.floor(1e3 * a), l = Math.floor(1e3 * a - t) / c, h = this.progressBar.width;
this.progress.width = l * h;
};
e.prototype.update = function() {
var t = l.TimeMgr.getSTimestamp();
if (this.endTime > t) {
this.currentTime = Math.floor(this.endTime - this.startTime - (t - this.startTime));
this.labelNum.getComponent(cc.Label).string = f.InventoryDB.getDurationTime(this.currentTime);
this.updateMpView(this.currentTime);
} else {
u.NpcDeadModel.reqEndHealNpc(1);
c.MessageCenter.dispatch(d.EvName.ON_HOOK_BG_CLOSE);
}
};
return n([ m ], e);
}(g.UIComponent);
o.HealingNpcUI = v;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/InventoryDB": void 0,
"../../../../scripts/models/NpcDeadModel": void 0,
"../../../../scripts/models/UserModel": void 0,
"../../../../scripts/models/WorldChatModel": void 0,
"../../../../scripts/utils/EvName": void 0
} ],