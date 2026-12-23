InstEntrUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b485aApNKlNvIgTS9e5pUFK", "InstEntrUI");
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
o.InstEntrUI = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../scripts/mgrs/BundleMgr"), h = t("../../../scripts/models/CopyTeamModel"), d = t("../../../scripts/models/InstDungeonModel"), u = t("../../../scripts/models/SkillTable"), g = t("../../../scripts/utils/EvName"), f = t("../../../scripts/gui/uicomponents/Alert"), m = t("../../../scripts/gui/uicomponents/UIComponent"), v = t("../../../scripts/mgrs/LayerMgr"), y = t("../../../scripts/models/vos/RoleBaseInfo"), I = t("../../../scripts/models/RoleOtherInfo"), b = cc._decorator.ccclass, C = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "fuben/InstEntrUI";
e.label = null;
e.btns = [];
e.backBtn = null;
e.dungeonID = 0;
e.dgData = null;
e.isElite = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.dungeonID = 0;
this.dgData = null;
this.label = this.getPathByNode("Bg/Label");
for (var e = 0; e < 4; e++) {
var o = this.getPathByNode("Bg/Button" + (e + 1));
this.addButtonListen(o, this, this.onClick, e);
o.getComponent(cc.Button).interactable = !1;
this.btns.push(o);
}
this.backBtn = this.getPathByNode("Bg/BackButton");
this.addButtonListen(this.backBtn, this, this.onBackClick);
this.getPathByNode("Bg").on(cc.Node.EventType.TOUCH_START, function() {
return !1;
}, this, !1);
};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(g.EvName.INIT_DUNGEON_ENTR, this.dungeonEntrData, this);
c.MessageCenter.on(g.EvName.REMOVE_INST_ENTR_UI, this.onCloseSelf, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(g.EvName.INIT_DUNGEON_ENTR, this.dungeonEntrData, this);
c.MessageCenter.off(g.EvName.REMOVE_INST_ENTR_UI, this.onCloseSelf, this);
};
e.prototype.start = function() {
var t = r.getItem(this.data.npcID, "npc"), e = this.dungeonID = t.Task[0], o = r.getItem(e, "fuben");
this.label.getComponent(cc.Label).string = a.getText(o.Description);
5 != this.dungeonID && d.InstDungeonModel.reqDungeonData(this.dungeonID);
30001 != this.data.npcID && 10494 != this.data.npcID || (this.isElite = !0);
this.btns[3].active = this.isElite;
if (5 == this.dungeonID) {
this.btns[0].getComponent(cc.Button).interactable = !0;
for (var i = 1; i < 4; ++i) this.btns[i].active = !1;
this.btns[0].getComponentInChildren(cc.Label).string = this.btns[3].getComponentInChildren(cc.Label).string;
this.btns[0].getComponent(cc.Widget).horizontalCenter = 0;
this.btns[0].position.x = 0;
cc.log("------");
}
};
e.prototype.dungeonEntrData = function(t, e) {
for (var o = 0; o < e[3]; ++o) this.btns[o].getComponent(cc.Button).interactable = !0;
if (this.isElite) {
var i = y.RoleBaseInfo.finishTaskObj;
10494 == this.data.npcID ? this.btns[2].getComponent(cc.Button).interactable = !!i.hasOwnProperty(722210) : this.btns[2].getComponent(cc.Button).interactable = !0;
this.btns[3].getComponent(cc.Button).interactable = 10494 != this.data.npcID;
}
this.dgData = e;
c.MessageCenter.dispatch(g.EvName.BUY_DG_CHALLENGE_DATA, this.dgData);
};
e.prototype.onClick = function(t) {
var e = t.node.tag1;
switch (parseInt(this.data.npcID)) {
case 30001:
e < 2 ? this.onCheckBoxUI(e) : this.startEnterCopyFight(e);
break;

case 10494:
e < 2 ? this.onCheckBoxUI(e) : this.startAreaCopyFight(e);
break;

case 16796:
this.enterCopyFight(this.dungeonID);
break;

default:
this.onCheckBoxUI(e);
}
};
e.prototype.onCloseSelf = function() {
l.PopUpMgr.removePopUp(this.node);
};
e.prototype.onCheckBoxUI = function(t) {
var e = this;
0 != r.getItem(this.dungeonID, "fuben").Spawn[t] ? p.default.prefabs.load("fuben/CheckBoxUI", cc.Prefab, function(o, i) {
var s = cc.instantiate(i);
l.PopUpMgr.addPopUp(s, v.LayerMgr.popUpLayer);
s.addComponent("CheckBoxUI").setData({
npcID: e.data.npcID,
handType: t,
dgData: e.dgData
});
}) : f.default.show(a.getText(938));
};
e.prototype.enterCopyFight = function(t) {
var e = r.getCopyConstData(t), o = u.SkillTable.getMySkEvalLv(), i = 0;
if (parseInt(e.level) <= 0 && e.level2.length > 0) {
for (var s = e.level2.split("|"), n = -1, c = 0, l = 0, p = 0; p < s.length; p++) {
var d = s[p].split(",");
if (parseInt(d[0]) > n && I.RoleOtherInfo.reBirthTime >= parseInt(d[0])) {
c = parseInt(d[1]);
n = parseInt(d[0]);
l = p;
}
}
o < c && (i = e.tips2.split("|")[l]);
} else o < parseInt(e.level) && (i = e.tips);
if (i > 0) {
var g = r.getItem(o, "level"), m = a.getText(6002315).replace(/\[1\]/g, a.getText(g.SkillEvaluate));
f.default.show(a.getText(i) + "\n\n" + m);
} else {
this.onCloseSelf(null, null);
h.CopyTeamModel.enterTeamCopy(t);
}
};
e.prototype.checkLevel2 = function(t) {
if (t.level2.length > 0) {
for (var e = t.level2.split("|"), o = -1, i = 0; i < e.length; i++) {
var s = e[i].split(",");
if (parseInt(s[0]) > o && I.RoleOtherInfo.reBirthTime >= parseInt(s[0])) {
parseInt(s[1]);
o = parseInt(s[0]);
}
}
u.SkillTable.getMySkEvalLv();
}
return !0;
};
e.prototype.startEnterCopyFight = function(t) {
var e = 1;
3 == t && (e = 2);
this.enterCopyFight(e);
};
e.prototype.startAreaCopyFight = function(t) {
2 == t && this.enterCopyFight(4);
};
e.prototype.onBackClick = function() {
this.onCloseSelf(null, null);
};
return n([ b ], e);
}(m.UIComponent);
o.InstEntrUI = C;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/CopyTeamModel": void 0,
"../../../scripts/models/InstDungeonModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/SkillTable": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],