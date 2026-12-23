GoodEvilAlertUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "779aftg7FdJE6Vcuo06nM0T", "GoodEvilAlertUI");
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
o.GoodEvilAlertUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/models/vos/RoleBaseInfo"), p = t("../../../model3/GoodEvilModel"), l = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../mgrs3/GoodEvilMgr"), u = t("../../../../scripts/gameconfigs/CFMgr"), d = t("../../../../scripts/mgrs/TimeMgr"), g = t("../../../../scripts/models/RumorModel"), m = t("../../../gamescenes3/maputils3/GoodEvilUtil"), f = t("../../../../scripts/mgrs/SoundMgr"), y = t("../../../../scripts/gui/uicomponents/Alert"), v = t("../../../../scripts/mgrs/GSceneMgr"), _ = cc._decorator, M = _.ccclass, C = _.property, I = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "goodEvil/goodEvilTask/GoodEvilAlertUI";
e.playerPic = null;
e.npcPic = null;
e.des = null;
e.place = null;
e.time = null;
e.btn_0 = null;
e.btn_1 = null;
e.btnLabel_0 = null;
e.btnLabel_1 = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.des = this.getPathByNode("bg/scrollview/view/content/des").getComponent(cc.Label);
this.place = this.getPathByNode("bg/place").getComponent(cc.Label);
this.time = this.getPathByNode("bg/time").getComponent(cc.Label);
this.btnLabel_0 = this.getPathByNode("bg/btnsLay/btn_0/Background/btnLabel").getComponent(cc.Label);
this.btnLabel_1 = this.getPathByNode("bg/btnsLay/btn_1/Background/btnLabel").getComponent(cc.Label);
this.btn_0 = this.getPathByNode("bg/btnsLay/btn_0");
this.btn_1 = this.getPathByNode("bg/btnsLay/btn_1");
this.addButtonListen(this.btn_0, this, this.onClickBtn, 0);
this.addButtonListen(this.btn_1, this, this.onClickBtn, 1);
p.GoodEvilModel.playerInfo ? this.playerPic.addChild(h.GoodEvilMgr.getUIAvatar()) : p.GoodEvilModel.npcInfo && m.GoodEvilUtil.setNpcFace(this, this.npcPic, p.GoodEvilModel.npcInfo);
this.des.string = m.GoodEvilUtil.getTalkStr();
var e = u.getItem(p.GoodEvilModel.mapId, "map");
this.place.string = a.getText(e.Name);
var o = !1;
this.btnLabel_0.string = a.getText(c.RoleBaseInfo.goodEvilCamp == c.RoleBaseInfo.goodCamp ? 6000554 : 6000555);
if (p.GoodEvilModel.npcInfo && p.GoodEvilModel.mapId == v.GSceneMgr.curSceneID && !this.data) {
o = !0;
this.btnLabel_1.string = a.getText(6000966);
}
this.btn_1.active = o;
};
e.prototype.attack = function() {
f.SoundMgr.playEffect("ge_atk");
h.GoodEvilMgr.startFight();
};
e.prototype.checkAttack = function() {
var t = this;
if (d.TimeMgr.getSTimestamp() < p.GoodEvilModel.endTime) if (p.GoodEvilModel.playerInfo) {
var e = p.GoodEvilModel.playerInfo;
p.GoodEvilModel.checkTarget(3, function() {
t.attack();
}, e.ohterInfo.id, 3);
} else p.GoodEvilModel.npcInfo && this.attack(); else {
h.GoodEvilMgr.clearTask();
y.default.show(a.getText(6000915));
}
};
e.prototype.onClickBtn = function(t) {
var e = t.node.tag1;
0 == e ? this.checkAttack() : 1 == e && !this.data && h.GoodEvilMgr.npcTarget && h.GoodEvilMgr.npcTarget.node && h.GoodEvilMgr.npcTarget.node.setPosition(m.GoodEvilUtil.getRBornPos());
l.PopUpMgr.removePopUp(this.node);
};
e.prototype.update = function() {
var t = Math.floor(Math.max(p.GoodEvilModel.endTime - d.TimeMgr.getSTimestamp(), 0) / 1e3);
this.time.string = a.getText(6000553) + g.RumorModel.showSecondTime(t);
};
n([ C(cc.Node) ], e.prototype, "playerPic", void 0);
n([ C(cc.Node) ], e.prototype, "npcPic", void 0);
return n([ M ], e);
}(r.UIComponent);
o.GoodEvilAlertUI = I;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/GSceneMgr": void 0,
"../../../../scripts/mgrs/SoundMgr": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/RumorModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../gamescenes3/maputils3/GoodEvilUtil": "GoodEvilUtil",
"../../../mgrs3/GoodEvilMgr": "GoodEvilMgr",
"../../../model3/GoodEvilModel": "GoodEvilModel"
} ],