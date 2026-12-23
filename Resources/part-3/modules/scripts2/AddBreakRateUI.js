AddBreakRateUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "58ac5zCQQpGK55VlYUzR1Ga", "AddBreakRateUI");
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
o.AddBreakRateUI = void 0;
var r = t("../../../../scripts/gameconfigs/CFMgr"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../../scripts/models/HangUpModel"), p = t("../../../../scripts/models/vos/RoleBaseInfo"), h = t("../../../../scripts/gui/uicomponents/UIComponent"), d = t("../../../../scripts/models/SkillUpgradeModel"), u = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "comUI/tanchuang/TupoItem";
e.title = null;
e.numLabel = null;
e.desLabel = null;
e.remainLabel = null;
e.minBtn = null;
e.plusBtn = null;
e.maxBtn = null;
e.btn1 = null;
e.btn2 = null;
e.curRate = 0;
e.itemId = 0;
e.useItemNum = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.title = this.getPathByNode("BG1/name");
this.numLabel = this.getPathByNode("BG1/label2");
this.desLabel = this.getPathByNode("BG1/label1");
this.remainLabel = this.getPathByNode("BG1/label3");
this.minBtn = this.getPathByNode("BG1/minus1");
this.addButtonListen(this.minBtn, this, this.onClickEvent, 0);
this.plusBtn = this.getPathByNode("BG1/plus1");
this.addButtonListen(this.plusBtn, this, this.onClickEvent, 1);
this.maxBtn = this.getPathByNode("BG1/MAX");
this.addButtonListen(this.maxBtn, this, this.onMaxUseEvent);
this.btn1 = this.getPathByNode("BG1/button_b_1");
this.addButtonListen(this.btn1, this, this.onUsedItemEvent);
this.btn2 = this.getPathByNode("BG1/button_b_2");
this.addButtonListen(this.btn2, this, this.onCloseEvent);
this.getPathByNode("BG1").on(cc.Node.EventType.TOUCH_START, function() {
return !1;
}, this, !1);
};
e.prototype.start = function() {
this.curRate = this.data.breakNum;
this.itemId = this.data.itemId;
var t = p.RoleBaseInfo.getItemNum(this.itemId), e = d.SkillUpgradeModel.costArr;
for (var o in e) t -= e[o];
t -= l.HangUpModel.itemBreakAdditionNum / 10;
this.useItemNum = t > 0 ? 1 : 0;
var i = r.getItem(this.itemId, "item");
this.title.getComponent(cc.Label).string = a.getText(i.Name);
this.numLabel.getComponent(cc.Label).string = this.useItemNum.toString();
this.desLabel.getComponent(cc.Label).string = a.getText(5960) + this.curRate + "% + " + 10 * this.useItemNum + "%";
this.remainLabel.getComponent(cc.Label).string = a.getText(110) + ":" + (t - this.useItemNum);
};
e.prototype.onCloseEvent = function() {
c.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickEvent = function(t) {
var e = t.node.tag1, o = p.RoleBaseInfo.getItemNum(this.itemId), i = d.SkillUpgradeModel.costArr;
for (var s in i) o -= i[s];
0 == e ? this.useItemNum > 0 && this.useItemNum-- : o > this.useItemNum && this.useItemNum++;
this.useItemNum = Math.floor(this.getMaxNum(this.useItemNum));
this.numLabel.getComponent(cc.Label).string = this.useItemNum.toString();
this.desLabel.getComponent(cc.Label).string = a.getText(5960) + this.curRate + "% + " + 10 * this.useItemNum + "%";
this.remainLabel.getComponent(cc.Label).string = a.getText(110) + ":" + (o - this.useItemNum);
};
e.prototype.getMaxNum = function(t) {
var e = (100 - this.curRate) / 10;
return Math.min(t, e);
};
e.prototype.onMaxUseEvent = function() {
var t = p.RoleBaseInfo.getItemNum(this.itemId), e = d.SkillUpgradeModel.costArr;
for (var o in e) t -= e[o];
var i = (100 - this.curRate) / 10;
this.useItemNum = Math.floor(Math.min(t, i));
this.numLabel.getComponent(cc.Label).string = this.useItemNum.toString();
this.desLabel.getComponent(cc.Label).string = a.getText(5960) + this.curRate + "% + " + 10 * this.useItemNum + "%";
this.remainLabel.getComponent(cc.Label).string = a.getText(110) + ":" + (t - this.useItemNum);
};
e.prototype.onUsedItemEvent = function() {
this.useItemNum > 0 && (d.SkillUpgradeModel.breakType > 0 ? d.SkillUpgradeModel.addSkillBreakRate(this.useItemNum) : l.HangUpModel.reqAddBreakRate(this.useItemNum));
c.PopUpMgr.removePopUp(this.node);
};
return n([ u ], e);
}(h.UIComponent);
o.AddBreakRateUI = g;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/HangUpModel": void 0,
"../../../../scripts/models/SkillUpgradeModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0
} ],