CheckBoxUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "1db88+jgY1AOKwDwFkfHBq4", "CheckBoxUI");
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
o.CheckBoxUI = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../scripts/models/InstDungeonModel"), p = t("../../../scripts/gui/uicomponents/UIComponent"), h = t("../../../scripts/core/events/MessageCenter"), d = t("../../../scripts/utils/EvName"), u = t("../../../scripts/mgrs/GSceneMgr"), g = t("../../../scripts/models/MultiPlayerModel"), f = t("../../../scripts/mgrs/BundleMgr"), m = t("../../../scripts/gui/uicomponents/Alert"), v = t("../../../scripts/mgrs/LayerMgr"), y = cc._decorator.ccclass, I = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "fuben/CheckBoxUI";
e.nameLabel = null;
e.desLabel = null;
e.numLabel = null;
e.btn = null;
e.comfirmType = 0;
e.dungeonID = 0;
e.numChleft = 0;
e.numVipChLeft = 0;
e.numBuyCh = 0;
e.buyCount = 0;
e.level = 0;
e.handType = 0;
e.isElite = !1;
e.btns = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameLabel = this.getPathByNode("Bg/name");
this.desLabel = this.getPathByNode("Bg/desLabel");
this.numLabel = this.getPathByNode("Bg/sprite1/Node/label2");
this.btn = this.getPathByNode("Bg/sprite1/button3");
this.addButtonListen(this.btn, this, this.onSaoDang);
for (var e = 0; e < 2; e++) {
var o = this.getPathByNode("Bg/sprite1/Node/button" + (e + 1));
this.addButtonListen(o, this, this.onAddClick, e);
}
for (e = 0; e < 2; e++) {
var i = this.getPathByNode("Bg/button" + (e + 1));
this.addButtonListen(i, this, this.onClick, e);
this.btns.push(i);
}
this.getPathByNode("Bg").on(cc.Node.EventType.TOUCH_START, function() {
return !1;
}, this, !1);
};
e.prototype.addEventListeners = function() {
h.MessageCenter.on(d.EvName.BUY_DG_CHALLENGE_SUCCEED, this.buySucceed, this);
h.MessageCenter.on(d.EvName.BUY_DG_CHALLENGE_DATA, this.updateDgData, this);
};
e.prototype.removeEventListeners = function() {
h.MessageCenter.off(d.EvName.BUY_DG_CHALLENGE_SUCCEED, this.buySucceed, this);
h.MessageCenter.off(d.EvName.BUY_DG_CHALLENGE_DATA, this.updateDgData, this);
};
e.prototype.start = function() {
this.isElite = 30001 == this.data.npcID;
this.handType = this.data.handType;
var t = r.getItem(this.data.npcID, "npc");
this.dungeonID = t.Task[0];
var e = r.getItem(u.GSceneMgr.curSceneID, "map"), o = g.MultiPlayerModel.selectChannelId, i = a.getText(e.Name);
40001 == u.GSceneMgr.curSceneID && (i = a.getText("1476").replace(/\[1\]/, o));
this.nameLabel.getComponent(cc.Label).string = i;
this.dungeonEntrData(this.data.dgData);
};
e.prototype.buySucceed = function() {
if (0 == this.comfirmType) {
l.InstDungeonModel.reqEnterDungeon(this.dungeonID, l.InstDungeonModel.level + 1);
c.PopUpMgr.removePopUp(this.node);
h.MessageCenter.dispatch(d.EvName.REMOVE_INST_ENTR_UI);
} else if (1 == this.comfirmType) {
l.InstDungeonModel.reqSweep(this.dungeonID, this.handType, this.buyCount);
c.PopUpMgr.removePopUp(this.node);
h.MessageCenter.dispatch(d.EvName.REMOVE_INST_ENTR_UI);
} else l.InstDungeonModel.reqDungeonData(this.dungeonID);
};
e.prototype.updateDgData = function(t, e) {
this.data.dgData = e;
this.dungeonEntrData(this.data.dgData);
};
e.prototype.dungeonEntrData = function(t) {
this.dungeonID = t[4];
this.numChleft = t[0];
this.numVipChLeft = t[1];
this.numBuyCh = t[2];
null == this.numChleft && (this.numChleft = 0);
var e = a.getText(5885).replace(/\[1\]/, this.numChleft).replace(/\[2\]/, this.numBuyCh + this.numVipChLeft);
this.desLabel.getComponent(cc.Label).string = e;
this.buyCount = this.numChleft;
this.numLabel.getComponent(cc.Label).string = this.buyCount.toString();
t[5] && t[5][this.handType] > 0 ? this.btn.getComponent(cc.Button).interactable = this.buyCount > 0 : this.btn.getComponent(cc.Button).interactable = !1;
if (0 == this.buyCount) {
this.btns[0].getComponent(cc.Button).interactable = !1;
this.numBuyCh + this.numVipChLeft == 0 ? this.btns[0].getComponent(cc.Button).interactable = !1 : this.btns[0].getComponent(cc.Button).interactable = !0;
} else this.btns[0].getComponent(cc.Button).interactable = !0;
};
e.prototype.onAddClick = function(t) {
if (0 == t.node.tag1) this.buyCount > 1 ? this.buyCount-- : this.buyCount = 0; else if (this.buyCount < this.numChleft) this.buyCount++; else {
this.comfirmType = -1;
this.buyTimes();
}
this.numLabel.getComponent(cc.Label).string = this.buyCount.toString();
};
e.prototype.onClick = function(t) {
if (0 == t.node.tag1) if (0 == this.handType) {
l.InstDungeonModel.level = 0;
this.popConfirmPanel();
} else if (1 == this.handType) {
l.InstDungeonModel.level = 1;
this.popConfirmPanel();
} else if (2 == this.handType) if (this.isElite) {
l.InstDungeonModel.level = 2;
this.popConfirmPanel();
} else this.startEnterCopyFight(1); else 3 == this.handType && this.startEnterCopyFight(1); else c.PopUpMgr.removePopUp(this.node);
};
e.prototype.onSaoDang = function() {
l.InstDungeonModel.level = this.handType;
this.popConfirmPanel(1);
};
e.prototype.buyTimes = function() {
var t = this;
this.numBuyCh + this.numVipChLeft > 0 ? f.default.prefabs.load("fuben/BuyBoxUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
c.PopUpMgr.addPopUp(i, v.LayerMgr.popUpLayer, 1, !0);
i.addComponent("BuyBoxUI").setData({
dungeonID: t.dungeonID,
buy: t.numBuyCh,
vip: t.numVipChLeft
});
}) : m.default.show(a.getText(7353));
};
e.prototype.popConfirmPanel = function(t) {
var e = this;
void 0 === t && (t = 0);
this.comfirmType = t;
var o = r.getItem(this.dungeonID, "fuben");
if (0 == o.Spawn[l.InstDungeonModel.level]) m.default.show(a.getText(938)); else if (this.buyCount > 0) {
var i = 0 == this.comfirmType ? 937 : 1186, s = a.getText(i).replace(/\[1\]/, this.numChleft).replace(/\[2\]/, o.ChallengeTimes);
m.default.show(s, [ {
flag: 0,
name: a.getText("579")
}, {
flag: 1,
name: a.getText("580")
} ], function(t) {
if (0 == t) {
0 == e.comfirmType ? l.InstDungeonModel.reqEnterDungeon(e.dungeonID, l.InstDungeonModel.level + 1) : l.InstDungeonModel.reqSweep(e.dungeonID, e.handType, e.buyCount);
h.MessageCenter.dispatch(d.EvName.REMOVE_INST_ENTR_UI);
}
});
c.PopUpMgr.removePopUp(this.node);
} else this.buyTimes();
};
e.prototype.startEnterCopyFight = function() {
c.PopUpMgr.removePopUp(this.node);
};
return n([ y ], e);
}(p.UIComponent);
o.CheckBoxUI = I;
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
"../../../scripts/models/InstDungeonModel": void 0,
"../../../scripts/models/MultiPlayerModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],