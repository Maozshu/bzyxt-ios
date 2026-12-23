LotteryRebateItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "bb9eddWhZJHeYKwWUnhu50U", "LotteryRebateItem");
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
o.LotteryRebateItem = void 0;
var r = t("../../../../../scripts/gameconfigs/LangMgr"), a = t("../../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../model3/LotteryRebateModel"), p = cc._decorator, l = p.ccclass, h = p.property, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.des = null;
e.icon = null;
e.num = null;
e.btn = null;
e.btnBg = null;
e.btnLabel = null;
e.status = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.des = this.getPathByNode("des").getComponent(cc.Label);
this.num = this.getPathByNode("reward/num").getComponent(cc.Label);
this.btnLabel = this.getPathByNode("btn/btnBg/btnLabel").getComponent(cc.Label);
this.addButtonListen(this.btn, this, this.onClickBtn);
this.des.string = r.getText(6001231).replace(/\[1\]/, this.data.times.toString());
this.setSpriteFrameName(this.icon, "precious", "precious" + this.data.reward[0], null, cc.assetManager.getBundle("store"));
this.num.getComponent(cc.Label).string = this.data.reward[1].toString();
this.status = c.LotteryRebateModel.getTaskStatus(this.data);
this.refresh();
};
e.prototype.refresh = function() {
this.btn.getComponent(cc.Button).enabled = 1 == this.status;
this.setSpriteFrame(this.btnBg, "ui/event/label_" + this.getBtnBgPic());
this.btnLabel.string = this.getBtnLabel();
};
e.prototype.getBtnLabel = function() {
var t = "";
switch (this.status) {
case 0:
t = (t = (t = r.getText(6001232)).replace(/\[1\]/g, c.LotteryRebateModel.num.toString())).replace(/\[2\]/g, this.data.times.toString());
break;

case 1:
t = r.getText(593);
break;

case 2:
t = r.getText(791);
}
return t;
};
e.prototype.getBtnBgPic = function() {
return [ "2", "1", "3" ][this.status];
};
e.prototype.onClickBtn = function() {
c.LotteryRebateModel.receiveReward(this.data.id);
};
n([ h(cc.Node) ], e.prototype, "icon", void 0);
n([ h(cc.Node) ], e.prototype, "btn", void 0);
n([ h(cc.Node) ], e.prototype, "btnBg", void 0);
return n([ l ], e);
}(a.UIComponent);
o.LotteryRebateItem = u;
cc._RF.pop();
}, {
"../../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../model3/LotteryRebateModel": "LotteryRebateModel"
} ],