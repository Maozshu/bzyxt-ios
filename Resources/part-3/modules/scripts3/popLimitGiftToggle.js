popLimitGiftToggle: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "7057cPBVCZF7oDwFCt4MhG+", "popLimitGiftToggle");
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
o.popLimitGiftToggle = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/core/events/MessageCenter"), p = t("../../../scripts/utils/EvName"), l = t("../../model3/PopGiftModel"), h = t("../../../scripts/gameconfigs/CFMgr"), u = cc._decorator, d = u.ccclass, g = (u.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.content = null;
e.toggleTemplate = null;
e.btns = [];
e.tanhao = null;
e.nameArray = [];
e.flag = 0;
e.idArr = [];
e.btnArr = [];
e.selectPage = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.content = this.getPathByNode("topSprite/ScrollView/view/content");
this.toggleTemplate = this.getPathByNode("topSprite/ScrollView/view/content/Toggle");
};
e.prototype.start = function() {
this.setBtns(this.data.giftMap);
};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(p.EvName.CLOSE_GIFT_TANHAO, this.closeTanhao, this);
c.MessageCenter.on(p.EvName.ACHIEVE_GIFT_BUY, this.achieveGiftBuy, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(p.EvName.CLOSE_GIFT_TANHAO, this.closeTanhao, this);
c.MessageCenter.off(p.EvName.ACHIEVE_GIFT_BUY, this.achieveGiftBuy, this);
};
e.prototype.setBtns = function(t) {
this.content.removeAllChildren();
this.btns = [];
this.sortToggleTime(t);
this.setToggle();
};
e.prototype.achieveGiftBuy = function(t, e) {
this.data = e;
this.onChangePage(this.selectPage);
};
e.prototype.sortToggleTime = function(t) {
for (var e in t) {
t[e].et;
this.nameArray.push(e);
}
this.nameArray.sort(function(e, o) {
return t[e].et - t[o].et;
});
};
e.prototype.setToggle = function() {
for (var t = 0; t < this.nameArray.length; t++) {
var e = cc.instantiate(this.toggleTemplate);
e.active = !0;
this.addButtonListen(e, this, this.onClickBtn, t);
var o = h.getItem(this.nameArray[t], "time_limit_sale").giftname;
e.getChildByName("Label1").getComponent(cc.Label).string = a.getText(o);
this.btns.push(e);
this.content.addChild(e);
}
this.changeCurToggle();
};
e.prototype.changeCurToggle = function() {
if (!(this.btns.length <= 0)) {
if (0 == l.PopGiftModel.popGiftToggle) {
this.flag = 0;
var t = this.nameArray[this.flag];
this.selectPage = t;
this.btns[0].getChildByName("Checkmark").active = !0;
this.onChangePage(t);
} else for (var e = 0; e < this.nameArray.length; e++) if (l.PopGiftModel.popGiftToggle == this.nameArray[e]) {
t = this.nameArray[e];
this.btns[e].getChildByName("Checkmark").active = !0;
this.onChangePage(t);
break;
}
this.selectPage = t;
this.checkTanhao();
}
};
e.prototype.checkTanhao = function() {
for (var t = 0; t < this.idArr.length; t++) 0 == this.data.giftMap[this.idArr[t]].c ? this.btns[t].getChildByName("tanhao").active = !0 : this.btns[t].getChildByName("tanhao").active = !1;
this.checkBackTanhao();
};
e.prototype.checkBackTanhao = function() {
l.PopGiftModel.popGiftTanhao = !1;
for (var t = 0; t < this.btns.length; t++) if (1 == this.btns[t].getChildByName("tanhao").active) {
l.PopGiftModel.popGiftTanhao = !0;
break;
}
c.MessageCenter.dispatch(p.EvName.CLOSE_LIMIT_GIFT_TANHAO, {});
};
e.prototype.onClickBtn = function(t) {
var e = t.node.tag1;
if (this.flag != parseInt(e)) {
this.flag = parseInt(e);
var o = this.nameArray[this.flag];
this.selectPage = o;
for (var i = 0; i < this.btns.length; i++) this.btns[i].getChildByName("Checkmark").active = i == this.flag;
this.onChangePage(o);
}
};
e.prototype.onChangePage = function(t) {
this.data.giftMap[t] && (this.btnArr = this.data.giftMap[t].gs);
if (1 == this.btns[this.flag].getChildByName("tanhao").active) {
this.btns[this.flag].getChildByName("tanhao").active = !1;
l.PopGiftModel.reqLookGiftActive(parseInt(t), this.flag);
}
c.MessageCenter.dispatch(p.EvName.CHANGE_GIFT_PAGE, {
prefabName: t,
flag: this.flag,
btnStateArr: this.btnArr,
data: this.data
});
};
e.prototype.closeTanhao = function(t, e) {
this.btns[e.flag].getChildByName("tanhao").active = !1;
this.checkBackTanhao();
};
return n([ d ], e);
}(r.UIComponent));
o.popLimitGiftToggle = g;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/utils/EvName": void 0,
"../../model3/PopGiftModel": "PopGiftModel"
} ],