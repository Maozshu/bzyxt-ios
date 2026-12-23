TigerMachine: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "5b9b8erIdJLJKAQwm83grl8", "TigerMachine");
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
o.TigerMachine = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../scripts/mgrs/BundleMgr"), p = t("../../../scripts/mgrs/LayerMgr"), h = t("../../../scripts/models/SlotMachModel"), d = t("../../../scripts/models/vos/RoleBaseInfo"), u = t("../../../scripts/gui/uicomponents/UIComponent"), g = t("../../../scripts/utils/EvName"), f = t("../../../scripts/core/events/MessageCenter"), m = t("../../../scripts/mgrs/SoundMgr"), v = t("../../../scripts/gui/uicomponents/Alert"), y = t("../../../scripts/mgrs/GSceneMgr"), I = cc._decorator.ccclass, b = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "fuben/TigerMachine";
e.backBtn = null;
e.btn = null;
e.poss = [];
e.cardNumArr = null;
e.rewards = null;
e.numComplete = 0;
e.csps = [];
e.tigerRewardUI = null;
e.bgCard = null;
e.infoLabe = null;
e.itemLabe = null;
e.spine = null;
return e;
}
e.prototype.onLoad = function() {
var e = this;
t.prototype.onLoad.call(this);
y.GSceneMgr.hideScene();
this.backBtn = this.getPathByNode("UInode/backButton");
this.addButtonListen(this.backBtn, this, this.onBack);
this.btn = this.getPathByNode("Button");
this.addButtonListen(this.btn, this, this.onClick);
this.bgCard = this.getPathByNode("BgCard");
this.tigerRewardUI = this.getPathByNode("BgCard/rewardcard");
this.itemLabe = this.getPathByNode("BgCard/rewardcard/item");
this.spine = this.getPathByNode("spine");
this.spine.active = !1;
for (var o = 0; o < 3; o++) {
var i = this.getPathByNode("pos" + (o + 1));
this.poss.push(i);
}
this.getPathByNode("player").addComponent("TowerPlayer").refreshLook("stand_B");
this.bgCard.active = !1;
this.getPathByNode("BgCard").on(cc.Node.EventType.TOUCH_START, function() {
e.bgCard.active = !1;
e.backBtn.getComponent(cc.Button).interactable = !0;
e.btn.getComponent(cc.Button).interactable = !0;
}, this);
};
e.prototype.addEventListeners = function() {
f.MessageCenter.on(g.EvName.ON_GET_SLOT_RESULT, this.onGetSlotResultEvent, this);
};
e.prototype.removeEventListeners = function() {
f.MessageCenter.off(g.EvName.ON_GET_SLOT_RESULT, this.onGetSlotResultEvent, this);
};
e.prototype.start = function() {
h.SlotMachModel.currentNPC = this.data;
var t = null;
cc.sys.localStorage.getItem(d.RoleBaseInfo.roleID + "skipTigerAnim") && (t = JSON.parse(cc.sys.localStorage.getItem(d.RoleBaseInfo.roleID + "skipTigerAnim")));
if (null == t) {
t = !1;
cc.sys.localStorage.setItem(d.RoleBaseInfo.roleID + "skipTigerAnim", JSON.stringify(t));
}
for (var e = 0; e < 3; e++) {
var o = new cc.Node();
this.poss[e].addChild(o);
o.setAnchorPoint(cc.v2(.5, .5));
o.setContentSize(this.poss[e].getContentSize());
var i = o.addComponent("CardStripe");
i.setData(this.rollComplete.bind(this));
this.csps.push(i);
}
};
e.prototype.onBack = function() {
c.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClick = function() {
var t = this, e = this.getTigerBinItem();
if (null != e) {
var o = r.getItem(e.item[0], "item"), i = a.getText(3406) + ":" + a.getText(o.Name) + "*" + e.item[1];
l.default.prefabs.load("fuben/TigerMachineAlert", cc.Prefab, function(e, o) {
t.backBtn.getComponent(cc.Button).interactable = !1;
t.btn.getComponent(cc.Button).interactable = !1;
var s = cc.instantiate(o);
c.PopUpMgr.addPopUp(s, p.LayerMgr.popUpLayer);
s.addComponent("AlertMachine").setData({
npcId: t.data,
content: i,
callBack: function() {
t.backBtn.getComponent(cc.Button).interactable = !0;
t.btn.getComponent(cc.Button).interactable = !0;
}
});
});
}
};
e.prototype.rollComplete = function() {
var t = this;
++this.numComplete;
if (3 == this.numComplete) {
this.csps[0].node.active = !1;
this.csps[1].node.active = !1;
this.csps[2].node.active = !1;
this.spine.active = !0;
var e = this.spine.getComponent(sp.Skeleton);
e.setCompleteListener(function() {
t.spine.active = !1;
if (t.rewards) {
t.backBtn.getComponent(cc.Button).interactable = !1;
t.btn.getComponent(cc.Button).interactable = !1;
t.bgCard.active = !0;
var e = t.cardNumArr[0] == t.cardNumArr[1] ? t.cardNumArr[0] : t.cardNumArr[2], o = r.getTable("tiger")[e].rewardcard;
t.tigerRewardUI.active = !1;
t.setSpriteFrame(t.tigerRewardUI, "ui/tiger_mach/" + o);
t.setDataInfo();
} else {
t.backBtn.getComponent(cc.Button).interactable = !0;
t.btn.getComponent(cc.Button).interactable = !0;
t.bgCard.active = !1;
v.default.show(a.getText(3746));
}
t.csps[0].node.active = !0;
t.csps[1].node.active = !0;
t.csps[2].node.active = !0;
});
e.setAnimation(0, "atk", !1);
}
};
e.prototype.getTigerBinItem = function() {
var t = r.getTable("tiger");
for (var e in t) if (t[e].npc == this.data) return t[e];
return null;
};
e.prototype.showRewardNow = function(t) {
if (this.rewards) {
this.bgCard.active = !0;
this.backBtn.getComponent(cc.Button).interactable = !1;
this.btn.getComponent(cc.Button).interactable = !1;
var e = this.cardNumArr[0] == this.cardNumArr[1] ? this.cardNumArr[0] : this.cardNumArr[2], o = r.getTable("tiger")[e].rewardcard;
this.tigerRewardUI.active = !1;
this.setSpriteFrame(this.tigerRewardUI, "ui/tiger_mach/" + o);
this.setDataInfo();
} else {
this.bgCard.active = !1;
v.default.show(a.getText(3746));
this.backBtn.getComponent(cc.Button).interactable = !0;
this.btn.getComponent(cc.Button).interactable = !0;
}
this.csps[0].setCardNow(t.cardNumArr[0]);
this.csps[1].setCardNow(t.cardNumArr[1]);
this.csps[2].setCardNow(t.cardNumArr[2]);
};
e.prototype.setDataInfo = function() {
var t = "", e = 0;
for (var o in this.rewards) {
if (0 != parseInt(this.rewards[o])) {
var i = [ parseInt(o), parseInt(this.rewards[o]) ], s = r.getItem(i[0], "item");
t += a.getText(s.Name) + "  " + i[1];
}
++e % 2 == 0 && (t += "\n");
}
this.itemLabe.getComponent(cc.Label).string = t;
};
e.prototype.onGetSlotResultEvent = function(t, e) {
var o = this;
if (1 == e.eRet || 5 == e.eRet) {
this.cardNumArr = e.cardNumArr;
this.rewards = e.hasOwnProperty("rewardArray") ? e.rewardArray : null;
this.csps[0].node.active = !0;
this.csps[1].node.active = !0;
this.csps[2].node.active = !0;
var i = null;
cc.sys.localStorage.getItem(d.RoleBaseInfo.roleID + "skipTigerAnim") && (i = JSON.parse(cc.sys.localStorage.getItem(d.RoleBaseInfo.roleID + "skipTigerAnim")));
if (i) {
this.numComplete = 3;
this.showRewardNow(e);
} else {
m.SoundMgr.playEffect("laohuji");
this.numComplete = 0;
this.csps[0].startRoll(e.cardNumArr[0]);
var s = setTimeout(function() {
o.csps[1].startRoll(e.cardNumArr[1]);
clearTimeout(s);
var t = setTimeout(function() {
o.csps[2].startRoll(e.cardNumArr[2]);
clearTimeout(t);
}, 1e3);
}, 1e3);
}
} else {
this.backBtn.getComponent(cc.Button).interactable = !0;
this.btn.getComponent(cc.Button).interactable = !0;
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
y.GSceneMgr.showScene();
};
return n([ I ], e);
}(u.UIComponent);
o.TigerMachine = b;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/mgrs/SoundMgr": void 0,
"../../../scripts/models/SlotMachModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],