BettingUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e6334pJ3M5KU4+S8Y2ApS/d", "BettingUI");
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
o.BettingUI = void 0;
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/models/GamblingModel"), l = t("../../../scripts/models/vos/RoleBaseInfo"), p = t("../../../scripts/gui/uicomponents/Alert"), h = t("../../../scripts/gameconfigs/LangMgr"), d = t("../../../scripts/core/events/MessageCenter"), u = t("../../../scripts/utils/EvName"), g = t("../../../scripts/gameconfigs/CFMgr"), f = cc._decorator.ccclass, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "duchang/duchang2";
e.curNum = 0;
e.curType = -1;
e.curClickNum = 0;
e.selectToggle = null;
e.curSelectType = -1;
e.potentNum = null;
e.handSpr = null;
e.numText = null;
e.backbtn = null;
e.spriteQ = null;
e.minus = null;
e.plus = null;
e.all = null;
e.big = null;
e.small = null;
e.chip_toggle1 = null;
e.chip_toggle2 = null;
e.chip_toggle3 = null;
e.markSprite = null;
e.talkSpr = null;
e.talkText = null;
e.isTalk = !1;
e.selectTy = 0;
e.specialBg = null;
e.specialTip = null;
e.normalTip = null;
e.oneSelfNum = null;
e.otherNum = null;
e.moneyNodeAy = [];
e.moneyOneself = 0;
e.normalBg = null;
e.npcBg = null;
e.curToggle = null;
e.bgSpr = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.curNum = 0;
this.curType = -1;
this.curClickNum = 0;
this.selectToggle = null;
this.curToggle = null;
this.curSelectType = -1;
this.potentNum = this.getPathByNode("NewNodes/money/numTxt");
this.handSpr = this.getPathByNode("chip/gamHand");
this.numText = this.getPathByNode("button_e/label");
this.backbtn = this.getPathByNode("NewNodes/backbtn");
this.spriteQ = this.getPathByNode("NewNodes/spriteQ");
this.minus = this.getPathByNode("minus");
this.plus = this.getPathByNode("plus");
this.all = this.getPathByNode("all");
this.big = this.getPathByNode("normal/big");
this.small = this.getPathByNode("normal/small");
this.chip_toggle1 = this.getPathByNode("chip/toggle1");
this.chip_toggle2 = this.getPathByNode("chip/toggle2");
this.chip_toggle3 = this.getPathByNode("chip/toggle3");
this.addButtonListen(this.backbtn, this, this.onCloseCallBack);
this.addButtonListen(this.spriteQ, this, this.onClickTip);
this.addButtonListen(this.minus, this, this.onSubCallBack);
this.addButtonListen(this.plus, this, this.onAddCallBack);
this.addButtonListen(this.all, this, this.onAllCallBack);
this.addButtonListen(this.big, this, this.onClickSelectEvent, 1);
this.addButtonListen(this.small, this, this.onClickSelectEvent, 2);
this.addButtonListen(this.chip_toggle1, this, this.onToggleCallBack1, 700);
this.addButtonListen(this.chip_toggle2, this, this.onToggleCallBack2, 700);
this.addButtonListen(this.chip_toggle3, this, this.onToggleCallBack3, 700);
this.numText.getComponent(cc.Label).string = "0";
this.handSpr.active = !1;
this.markSprite = this.getPathByNode("blackbg");
this.addButtonListen(this.markSprite, this, this.onCloseMarkFunc);
this.talkSpr = this.getPathByNode("talkNode");
this.talkText = this.getPathByNode("talkNode/Label1").getComponent(cc.Label);
this.specialBg = this.getPathByNode("tableGameTwo");
this.specialTip = this.getPathByNode("special");
this.normalTip = this.getPathByNode("normal");
var e = this.getPathByNode("special/big"), o = this.getPathByNode("special/small"), i = this.getPathByNode("special/baozi");
this.addButtonListen(e, this, this.onClickSelectEvent, 1);
this.addButtonListen(o, this, this.onClickSelectEvent, 2);
this.addButtonListen(i, this, this.onClickSelectEvent, 3);
this.oneSelfNum = this.getPathByNode("money1/numTxt");
this.otherNum = this.getPathByNode("money1/potentText");
this.moneyNodeAy.push(this.getPathByNode("NewNodes/money"));
this.moneyNodeAy.push(this.getPathByNode("money1"));
this.normalBg = this.getPathByNode("tableGame/HPC_heguan");
this.npcBg = this.getPathByNode("tableGame/HPC_weixoabao");
this.bgSpr = this.getPathByNode("tableGame");
this.bgSpr.active = !1;
this.normalBg.active = !1;
};
e.prototype.start = function() {
this.schedule(this.startNpcTalk.bind(this), 5);
};
e.prototype.setType = function(t, e, o) {
void 0 === t && (t = 0);
void 0 === e && (e = 0);
void 0 === o && (o = 0);
this.selectTy = t;
this.specialBg.active = 1 == this.selectTy;
this.specialTip.active = 1 == this.selectTy;
this.normalTip.active = 1 != this.selectTy;
this.normalBg.active = 2 != this.selectTy;
this.bgSpr.active = 2 != this.selectTy;
switch (t) {
case 0:
this.potentNum.getComponent(cc.Label).string = l.RoleBaseInfo.chipNum.toString();
break;

case 2:
var i = g.getConstByID(307);
this.moneyOneself = l.RoleBaseInfo.getItemNum(i);
this.potentNum.getComponent(cc.Label).string = this.moneyOneself.toString();
this.setSpriteFrame(this.bgSpr, "ui/dragon/tableGame");
this.spriteQ.active = !1;
break;

default:
this.moneyOneself = e;
this.moneyNodeAy[0].active = !1;
this.moneyNodeAy[1].active = !0;
this.oneSelfNum.getComponent(cc.Label).string = h.getText(1409) + e.toString();
this.otherNum.getComponent(cc.Label).string = h.getText(1408) + o.toString();
this.all.active = !1;
this.npcBg.active = !0;
this.normalBg.active = !1;
}
};
e.prototype.onCloseEvent = function() {
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.onCloseMarkFunc = function() {
this.hideHandeSprite();
};
e.prototype.onClickSelectEvent = function(t) {
var e = t.node.tag1, o = Math.floor(this.curNum * this.curClickNum);
if (o > 0) {
0 == this.selectTy ? c.GamblingModel.reqBeginDice(3, o, e) : d.MessageCenter.dispatch(u.EvName.ADVENT_ROLL_DICE, {
number: o,
buyType: e
});
r.PopUpMgr.removePopUp(this.node);
}
};
e.prototype.onToggleCallBack1 = function(t) {
this.selectMoneyType(t, 0);
};
e.prototype.onToggleCallBack2 = function(t) {
this.selectMoneyType(t, 1);
};
e.prototype.onToggleCallBack3 = function(t) {
this.selectMoneyType(t, 2);
};
e.prototype.selectMoneyType = function(t, e) {
var o = t.getComponent(cc.Toggle).isChecked;
this.curToggle = t;
o ? this.setClickShowUI(t, e) : this.hideHandeSprite();
};
e.prototype.hideHandeSprite = function() {
this.curType = -1;
this.handSpr.active = !1;
this.markSprite.active = !1;
this.selectToggle && (this.selectToggle.isChecked = !1);
this.selectToggle = null;
this.numText.getComponent(cc.Label).string = "0";
this.curClickNum = 0;
};
e.prototype.onSubCallBack = function() {
if (-1 != this.curType && !(this.curClickNum <= 1)) {
this.curClickNum -= 1;
var t = this.curNum * this.curClickNum;
this.numText.getComponent(cc.Label).string = t.toString();
}
};
e.prototype.onAddCallBack = function(t) {
if (-1 != this.curType) {
var e = this.selectTy > 0 ? this.moneyOneself : l.RoleBaseInfo.chipNum;
if (this.curClickNum < 9) {
var o = this.curNum * (this.curClickNum + 1);
if (o > e) {
t.isChecked = !1;
p.default.show(h.getText("761"));
return;
}
if (this.selectTy > 0 && o > 1e4) {
p.default.show(h.getText("1419"));
return;
}
}
this.curClickNum += 1;
this.curClickNum > 9 && (this.curClickNum = 1);
var i = this.curNum * this.curClickNum;
this.numText.getComponent(cc.Label).string = i.toString();
}
};
e.prototype.onAllCallBack = function() {
if (-1 != this.curType) {
var t, e = g.getConstByID(308), o = g.getConstByID(309), i = g.getConstByID(310);
t = 2 == this.selectTy ? [ e, o, i ] : [ 100, 1e3, 1e4 ];
var s = this.selectTy > 0 ? this.moneyOneself : l.RoleBaseInfo.chipNum;
this.curClickNum = Math.floor(s / t[this.curSelectType]);
this.curClickNum > 9 && (this.curClickNum = 9);
var n = this.curNum * this.curClickNum;
this.numText.getComponent(cc.Label).string = n.toString();
}
};
e.prototype.setClickShowUI = function(t, e) {
var o = g.getConstByID(308), i = g.getConstByID(309), s = g.getConstByID(310), n = [ 100, 1e3, 1e4 ];
2 == this.selectTy && (n = [ o, i, s ]);
if ((this.selectTy > 0 ? this.moneyOneself : l.RoleBaseInfo.chipNum) < n[e]) {
this.selectToggle && (this.selectToggle.isChecked = !0);
t.isChecked = !1;
p.default.show(h.getText("762"));
} else {
this.curSelectType = e;
this.selectToggle = t;
this.markSprite.active = !0;
this.handSpr.active = !0;
this.handSpr.setPosition(cc.v3(t.node.getPosition().x, t.node.getPosition().y));
this.numText.getComponent(cc.Label).string = n[e].toString();
this.curNum = n[e];
this.curType = 3;
this.curClickNum = 1;
}
};
e.prototype.onCloseCallBack = function() {
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickTip = function() {
p.default.show(h.getText("740"));
};
e.prototype.startNpcTalk = function() {
var t = [ 772, 773 ];
this.isTalk = !this.isTalk;
this.talkSpr.active = this.isTalk;
var e = Math.floor(Math.random() * t.length);
this.talkText.string = h.getText(t[e]);
};
e.prototype.update = function() {
if (this.selectToggle && 0 == this.selectToggle.getComponent(cc.Toggle).isChecked) {
this.hideHandeSprite();
this.selectToggle = null;
}
0 == this.handSpr.active && this.curToggle && this.curToggle.getComponent(cc.Toggle).isChecked && (this.curToggle.getComponent(cc.Toggle).isChecked = !1);
};
return n([ f ], e);
}(a.UIComponent);
o.BettingUI = m;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/GamblingModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],