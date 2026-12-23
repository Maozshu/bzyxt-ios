CookNumUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e1627WQgPRBXYj9+IRZPMhO", "CookNumUI");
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
}, r = this && this.__read || function(t, e) {
var o = "function" == typeof Symbol && t[Symbol.iterator];
if (!o) return t;
var i, s, n = o.call(t), r = [];
try {
for (;(void 0 === e || e-- > 0) && !(i = n.next()).done; ) r.push(i.value);
} catch (t) {
s = {
error: t
};
} finally {
try {
i && !i.done && (o = n.return) && o.call(n);
} finally {
if (s) throw s.error;
}
}
return r;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.CookNumUI = void 0;
var a = t("../../../../scripts/models/InnManageModel"), c = t("../../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../../scripts/gameconfigs/CFMgr"), p = t("../../../../scripts/gameconfigs/LangMgr"), h = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), d = t("../../../../scripts/core/events/MessageCenter"), u = t("../../../../scripts/utils/EvName"), g = cc._decorator, f = g.ccclass, m = (g.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.numTxt = null;
e.desTxts = [];
e.timeTxt = null;
e.dishData = null;
e.curNum = 0;
e.maxNum = 0;
e.topNum = 0;
e.costArr = [];
e.prefabName = "homeSim/InnManage/CookNumUI";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.topNum = a.InnManageModel.curBenchData.max;
this.numTxt = this.getPathByNode("bg/num");
this.timeTxt = this.getPathByNode("bg/costT");
var e = this.dishData.food_require.split("|"), o = this.getPathByNode("bg/food" + e.length);
o.active = !0;
for (var i = 0; i < e.length; i++) {
var s = o.getChildByName("food_" + (i + 1));
this.desTxts.push(s);
var n = r(e[i].split(","), 2), c = n[0], p = n[1], h = l.getItem(c, "foodconfig");
this.costArr.push(parseInt(p));
var d = Math.floor(a.InnManageModel.getFoodNum(parseInt(c)) / parseInt(p));
0 == i ? this.maxNum = d : d > 0 && d < this.maxNum && (this.maxNum = d);
s.getChildByName("icon").getComponent(cc.Sprite).spriteFrame = a.InnManageModel.getPlistImg(h.picture);
}
this.addButtonListen(this.getPathByNode("bg/plus"), this, this.onClickBtn, 0);
this.addButtonListen(this.getPathByNode("bg/max"), this, this.onClickBtn, 1);
this.addButtonListen(this.getPathByNode("bg/sub"), this, this.onClickBtn, 2);
this.addButtonListen(this.getPathByNode("bg/start"), this, this.onStartBtn);
this.changeLabels(1);
};
e.prototype.addEventListeners = function() {
d.MessageCenter.on(u.EvName.UPDATE_BENCHES_DATA, this.onSuccessEvent, this);
};
e.prototype.removeEventListeners = function() {
d.MessageCenter.off(u.EvName.UPDATE_BENCHES_DATA, this.onSuccessEvent, this);
};
e.prototype.onSuccessEvent = function() {
h.PopUpMgr.removePopUp(this.node);
};
e.prototype.onStartBtn = function() {
this.checkEnough() && a.InnManageModel.reqCookStart(this.dishData.id, this.curNum);
};
e.prototype.onClickBtn = function(t) {
var e = t.node.tag1, o = this.curNum;
switch (e) {
case 0:
o += 1;
break;

case 1:
o = this.maxNum;
break;

case 2:
o -= 1;
}
this.changeLabels(o);
};
e.prototype.changeLabels = function(t) {
t > this.topNum ? t = this.topNum : t < 0 && (t = 0);
this.numTxt.getComponent(cc.Label).string = String(t);
for (var e = this.dishData.food_require.split("|"), o = 0; o < e.length; o++) {
var i = e[o].split(","), s = i[0], n = i[1], r = a.InnManageModel.getFoodNum(s);
this.desTxts[o].getComponent(cc.Label).string = t * n + "/" + r;
var c = cc.color(0, 0, 0, 255);
t * n > r && (c = cc.color(222, 0, 0, 255));
this.desTxts[o].color = c;
}
var l = t * this.dishData.cooktime, h = (l >= 60 ? Math.floor(l / 60) + "分" : "") + l % 60 + "秒";
this.timeTxt.getComponent(cc.Label).string = p.getText(202201081) + ":" + h;
this.curNum = t;
};
e.prototype.setData = function(t) {
this.dishData = t;
};
e.prototype.checkEnough = function() {
for (var t = !0, e = [], o = this.dishData.food_require.split("|"), i = 0; i < this.costArr.length; i++) {
var s = o[i].split(","), n = s[0], r = this.curNum * s[1], c = a.InnManageModel.getFoodNum(n);
if (r - c > 0) {
var d = l.getItem(n, "foodconfig");
t = !1;
e.push({
icon: a.InnManageModel.getPlistImg(d.picture),
des: "x" + (r - c)
});
}
}
if (!t) {
var u = this;
a.InnManageModel.showAlert(p.getText(202201082), e, [ {
flag: 0,
name: p.getText(202201083)
}, {
flag: 1,
name: p.getText(13)
} ], function(t) {
if (0 == t) {
h.PopUpMgr.removePopUp(u.node);
a.InnManageModel.reqGetInnProductList();
}
});
}
return t;
};
return n([ f ], e);
}(c.UIComponent));
o.CookNumUI = m;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/InnManageModel": void 0,
"../../../../scripts/utils/EvName": void 0
} ],