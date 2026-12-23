newSinglePlot: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "28d6awMcHdM7py/A9Kz/HvU", "newSinglePlot");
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
o.newSinglePlot = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/core/events/MessageCenter"), p = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/mgrs/BundleMgr"), h = t("../../../scripts/mgrs/LoginMgr"), u = t("../../../scripts/utils/EvName"), d = t("../../../scripts/core/ui/mgrs/PopUpMgr"), g = cc._decorator.ccclass, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.isComplete = !1;
e.wordIndex = 0;
e.curIndex = 0;
e.timeIdAy = [];
e.playerHeadSpr = null;
e.npcHeadSpr = null;
e.rightDialogBg = null;
e.container = null;
e.reskey = "";
e.layout = null;
e.btnList_bt1 = null;
e.btnList_bt2 = null;
e.btnList_bt3 = null;
e.talk2_label2 = null;
e.talk1_label1 = null;
e.btnList = null;
e.spr1 = null;
e.spr2 = null;
e.spr3 = null;
e.talk1 = null;
e.talk2 = null;
e.mark1 = null;
e.mark2 = null;
e.tempLabel = null;
e.cirClePic = [];
e.currentDialogType = 0;
e.dialogArray = [];
e.currentShowStr = "";
e.isEnd = !1;
e.resolve = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.layout = this.getPathByNode("layout");
this.addButtonListen(this.layout, this, this.onNextCallBack);
this.btnList = this.getPathByNode("btnList");
this.spr1 = this.getPathByNode("spr1");
this.spr1.active = !0;
this.spr2 = this.getPathByNode("spr2");
this.spr3 = this.getPathByNode("spr3");
this.spr3.active = !0;
this.talk2 = this.getPathByNode("talk2");
this.talk1 = this.getPathByNode("talk1");
this.mark1 = this.getPathByNode("mark1");
this.mark2 = this.getPathByNode("mark2");
this.talk1_label1 = this.getPathByNode("talk1/label1");
this.talk2_label2 = this.getPathByNode("talk2/label2");
this.tempLabel = this.getPathByNode("tempLabel").getComponent(cc.Label);
this.baseInitData();
this.node.getComponent(cc.Widget).updateAlignment();
c.MessageCenter.dispatch(u.EvName.MAIN_MENU_EVENT, 0);
c.MessageCenter.dispatch(u.EvName.STOP_PLAYER);
if (h.LoginMgr.checkMiniGame()) {
this.talk1_label1.getComponent(cc.LabelOutline).width = 0;
this.talk2_label2.getComponent(cc.LabelOutline).width = 0;
}
};
e.prototype.setData = function(t, e, o) {
void 0 === e && (e = !1);
void 0 === o && (o = null);
var i = r.getItem(t, "dialog");
this.dialogArray = i.Dialog.split("|");
this.isEnd = e;
this.resolve = o;
};
e.prototype.start = function() {
this.curIndex = 0;
this.wordIndex = 0;
this.isComplete = !1;
this.setShowDialogUI();
};
e.prototype.setShowDialogUI = function() {
var t = this, e = this.dialogArray[0].split(",");
this.currentDialogType = e[0];
var o = "1000";
1 == e[0] && (o = e[1]);
this.reskey = o;
"10766" == o && (o = "10774");
this.setColorSpriteFrame(this.spr1, "npcs/" + o);
var i = 1;
this.currentShowStr = this.getCurrentDialogString(e[2]);
0 == e[0] && (i = e[1]);
l.default.prefabs.load("home/RoleDressUI", cc.Prefab, function(e, o) {
var s = cc.instantiate(o), n = s.addComponent("RoleDressUI");
n.setDressData({
colorvalue: 1
}, 0, i);
t.playerHeadSpr = n;
if (cc.isValid(t.spr2, !0)) {
t.spr2.addChild(s);
t.calculationBgAndWord();
t.typerEffect(t.currentShowStr, 50, t.backFun.bind(t));
}
});
};
e.prototype.onNextCallBack = function() {
if (this.isComplete) {
this.curIndex++;
if (this.dialogArray[this.curIndex]) {
this.isComplete = !1;
var t = this.dialogArray[this.curIndex].split(",");
this.currentShowStr = this.getCurrentDialogString(t[2]);
this.calculationBgAndWord();
this.typerEffect(this.currentShowStr, 50, this.backFun.bind(this));
} else {
d.PopUpMgr.removePopUp(this.node);
this.resolve && this.resolve();
}
} else {
var e = this.currentShowStr.length, o = 1 == this.currentDialogType ? this.talk1_label1.getComponent(cc.Label) : this.talk2_label2.getComponent(cc.Label);
if (o.string.length > 0 && o.string.length < e) {
o.string = this.currentShowStr;
this.tempLabel.string = this.currentShowStr;
this.tempLabel._forceUpdateRenderData();
o.node.setContentSize(this.tempLabel.node.getContentSize());
this.backFun();
}
}
};
e.prototype.calculationBgAndWord = function() {
var t = this.dialogArray[this.curIndex].split(",");
this.currentDialogType = t[0];
if (0 == parseInt(t[0])) {
this.spr3.active = !1;
this.spr2.active = !0;
this.talk2.active = !0;
this.changeRoleHeadSprite(t[1]);
this.mark1.active = !0;
this.mark2.active = !1;
} else if (1 == parseInt(t[0])) {
this.spr1.active = !0;
this.talk1.active = !0;
this.changeNpcHeadSprite(t[1]);
this.mark1.active = !1;
this.mark2.active = !0;
} else if (2 == parseInt(t[0])) {
this.spr2.active = !1;
this.talk2.active = !0;
this.spr3.active = !0;
this.changeRoleToNpcSprite(t[1]);
this.mark1.active = !0;
this.mark2.active = !1;
}
};
e.prototype.typerEffect = function(t, e, o) {
var i = 1 == this.currentDialogType ? this.talk1_label1.getComponent(cc.Label) : this.talk2_label2.getComponent(cc.Label);
i.string = "";
this.tempLabel.string = t;
this.tempLabel._forceUpdateRenderData();
i.node.setContentSize(this.tempLabel.node.getContentSize());
for (var s = t.split(""), n = s.length, r = this, a = 0; a < n; ++a) {
var c = setTimeout(function() {
i.string = i.string + s[r.wordIndex++];
Math.ceil(r.wordIndex) > n - 1 && null != o && o();
}.bind(this), e * a);
this.timeIdAy.push(c);
}
};
e.prototype.changeRoleHeadSprite = function(t) {
this.playerHeadSpr.changeRoleExpress(t);
};
e.prototype.changeNpcHeadSprite = function(t) {
0 != this.reskey.length && this.setColorSpriteFrame(this.spr1, "npcs/" + t);
};
e.prototype.changeRoleToNpcSprite = function(t) {
0 != this.reskey.length && this.setColorSpriteFrame(this.spr3, "npcs/" + t);
};
e.prototype.getCurrentDialogString = function(t) {
return a.getText(t);
};
e.prototype.backFun = function() {
this.isComplete = !0;
for (var t = 0; t < this.timeIdAy.length; t++) clearTimeout(this.timeIdAy[t]);
this.wordIndex = 0;
this.timeIdAy = [];
};
e.prototype.baseInitData = function() {
this.dialogArray = [];
this.timeIdAy = [];
this.currentShowStr = "";
this.isComplete = !1;
this.curIndex = 0;
this.playerHeadSpr = null;
this.npcHeadSpr = null;
this.wordIndex = 0;
this.currentDialogType = 0;
};
return n([ g ], e);
}(p.UIComponent);
o.newSinglePlot = m;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LoginMgr": void 0,
"../../../scripts/utils/EvName": void 0
} ],