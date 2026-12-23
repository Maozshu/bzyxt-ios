NewYearActiveUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "54167c4CBFGwoiamN17Ne7D", "NewYearActiveUI");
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
var r = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../../scripts/gui/uicomponents/Alert"), c = t("../../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../../scripts/models/vos/RoleBaseInfo"), l = t("../../../../scripts/gameconfigs/LangMgr"), h = t("../../../../scripts/utils/EvName"), u = t("../../../../scripts/core/events/MessageCenter"), d = t("../../../../scripts/gameconfigs/CFMgr"), g = t("../../../../scripts/mgrs/GameSettings"), m = t("../../../model3/NewYearBombModel"), f = cc._decorator, y = f.ccclass, v = (f.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "activeUI/yearBeastUI/NewYearActiveUI";
e.toggles = [];
e.nameText = null;
e.hpText = null;
e.hpBar = null;
e.numList = [];
e.nameList = [];
e.container = null;
e.activeData = null;
e.lockState = !1;
e._t = null;
return e;
}
e.prototype.onLoad = function() {
var e;
t.prototype.onLoad.call(this);
this.container = this.getPathByNode("Bg");
this.activeData = d.getItem(3, "activetime");
for (var o = 0; o < 4; o++) {
var i = this.getPathByNode("Bg/button" + o), s = null === (e = i.getChildByName("num")) || void 0 === e ? void 0 : e.getComponent(cc.Label), n = i.getChildByName("label").getComponent(cc.Label);
this.numList.push(s);
this.nameList.push(n);
this.addButtonListen(i, this, this.onChooseItemToAttack, o);
}
for (o = 0; o < 2; o++) this.toggles.push(this.getPathByNode("Bg/toggleContainer/toggle_" + o).getComponent(cc.Toggle));
this.nameText = this.getPathByNode("Bg/button4/label").getComponent(cc.Label);
this.hpText = this.getPathByNode("Bg/hpCure/Label").getComponent(cc.Label);
this.hpBar = this.getPathByNode("Bg/hpCure/proBarHp").getComponent(cc.ProgressBar);
var r = this.getPathByNode("Bg/esc"), a = this.getPathByNode("Bg/explain");
this.addButtonListen(r, this, this.onCloseEvent);
this.addButtonListen(a, this, this.onClickTip);
};
e.prototype.update = function() {
if (this.activeData && !this.lockState) for (var t = this.activeData.item, e = 0; e < this.numList.length; e++) {
var o = p.RoleBaseInfo.getItemNum(parseInt(t[e]));
this.numList[e].string = "" + o;
}
};
e.prototype.start = function() {
this.setItemNum();
this.setBeastHp();
if (!g.default.isMenuOn) {
u.MessageCenter.dispatch(h.EvName.MAIN_MENU_EVENT, 3);
var t = 50 - cc.winSize.height / 2;
this.container.setPosition(cc.v2(0, t));
}
};
e.prototype.onClickTip = function() {
a.default.show(l.getText(6013590));
};
e.prototype.onCloseEvent = function() {
u.MessageCenter.dispatch(h.EvName.CLEAR_LAYER_NODE);
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.addEventListeners = function() {
u.MessageCenter.on(h.EvName.SCENE_CHANGED, this.onSceneChanged, this);
u.MessageCenter.on(h.EvName.REFRESH_ACTIVE_UI, this.refreshUI, this);
u.MessageCenter.on(h.EvName.CONTAINER_CONTROL, this.containerControl, this);
};
e.prototype.removeEventListeners = function() {
u.MessageCenter.off(h.EvName.SCENE_CHANGED, this.onSceneChanged, this);
u.MessageCenter.off(h.EvName.REFRESH_ACTIVE_UI, this.refreshUI, this);
u.MessageCenter.off(h.EvName.CONTAINER_CONTROL, this.containerControl, this);
};
e.prototype.onSceneChanged = function() {
m.NewYearBombModel.clearLayerNode();
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.containerControl = function(t, e) {
if (this._t) {
this._t.stop();
this._t = null;
}
var o = cc.winSize.height;
if (e) cc.tween(this.container).to(.25, {
y: 380 - o / 2
}).start(); else {
var i = 50 - o / 2;
cc.tween(this.container).to(.25, {
y: i
}).start();
}
};
e.prototype.onChooseItemToAttack = function(t) {
var e = t.node.tag1;
if (m.NewYearBombModel.checkDuringTime()) {
if (!this.lockState) {
var o = 1;
this.toggles[0].isChecked ? o = 2 : this.toggles[1].isChecked && (o = 3);
var i = this.getFireItemId(e);
if (p.RoleBaseInfo.getItemNum(i) > 0) {
this.lockState = !0;
m.NewYearBombModel.reqUseFireWork(e, i, o);
} else a.default.show(l.getText(6126));
}
} else a.default.show(l.getText(1093));
};
e.prototype.setBeastHp = function() {
var t = m.NewYearBombModel.getSnowInfo();
this.hpText.string = m.NewYearBombModel.getBeastHp() + "/" + t.hp;
this.nameText.string = l.getText(6110).replace(/\[1\]/, t.ID - 11);
m.NewYearBombModel.getBeastHp() > parseInt(t.hp) ? this.hpBar.progress = 1 : this.hpBar.progress = m.NewYearBombModel.getBeastHp() / parseInt(t.hp);
};
e.prototype.setItemNum = function() {
for (var t = this.activeData.item, e = 0; e < 4; e++) {
var o = p.RoleBaseInfo.getItemNum(parseInt(t[e])), i = d.getItem(t[e], "item");
this.nameList[e].string = l.getText(i.Name);
this.numList[e].string = o.toString();
}
};
e.prototype.getFireItemId = function(t) {
return this.activeData.item[t];
};
e.prototype.judgeSnowBallNum = function(t) {
var e = !1, o = this.activeData.item, i = p.RoleBaseInfo.getItemNum(parseInt(o[0])), s = p.RoleBaseInfo.getItemNum(parseInt(o[1])), n = p.RoleBaseInfo.getItemNum(parseInt(o[2]));
(0 == t && i > 0 || 1 == t && s > 0 || 2 == t && n > 0 || 3 == t && i > 0 && s > 0 && n > 0) && (e = !0);
return e;
};
e.prototype.refreshUI = function() {
this.lockState = !1;
this.setItemNum();
this.setBeastHp();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.numList.length = 0;
};
return n([ y ], e);
}(c.UIComponent));
o.default = v;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/GameSettings": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/NewYearBombModel": "NewYearBombModel"
} ],