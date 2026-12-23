NewGFUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "be593lMZP1AdYyQJL0Qf+xY", "NewGFUI");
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
o.NewGFUI = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/models/GrowthModel"), c = t("../../../scripts/utils/EvName"), l = t("../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../scripts/gui/uicomponents/UISuperLayout"), h = t("./NewGFRender"), d = t("../../../scripts/gameconfigs/LangMgr"), u = t("../../../scripts/gui/uicomponents/Alert"), g = t("../../../scripts/core/ui/mgrs/PopUpMgr"), f = t("../../../scripts/gui/uicomponents/UISuperScrollView"), m = t("../../../scripts/mgrs/LoginMgr"), v = t("../../../scripts/models/vos/RoleBaseInfo"), y = cc._decorator, I = y.ccclass, b = (y.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.updateNode = null;
e.itemTemplate = null;
e.itemCell = null;
e.scrollView = null;
e.imgAssets = [];
e.sprite = null;
e.titles = [];
e.bgs = [];
e.lBtn = null;
e.rBtn = null;
e.content = null;
e.dataArr = [];
e.itemList = [];
e.anim = null;
e.layout = null;
e.index = 0;
e.initY = 0;
e.loadF = !0;
e.buyPrice = null;
e.priceNum = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.scrollView = this.getPathByNode("frame/scrollview").getComponent(f.default);
this.content = this.scrollView.content;
this.itemTemplate = this.getPathByNode("frame/ItemFrame");
this.itemCell = this.getPathByNode("frame/Item");
this.updateNode = this.getPathByNode("frame/updateNode");
this.buyPrice = this.getPathByNode("frame/updateNode/num");
this.addButtonListen(this.updateNode, this, this.onBuyMoneyEvent);
this.updateNode.getComponent(cc.Widget).updateAlignment();
this.initY = this.updateNode.y;
this.bgs.push(this.getPathByNode("frame/bg1"));
this.bgs.push(this.getPathByNode("frame/bg2"));
this.sprite = this.updateNode.getComponent(cc.Sprite);
this.lBtn = this.getPathByNode("frame/leftBtn");
this.addButtonListen(this.lBtn, this, this.onChangeTypeBtn, 0);
this.rBtn = this.getPathByNode("frame/rightBtn");
this.addButtonListen(this.rBtn, this, this.onChangeTypeBtn, 1);
this.titles.push(this.getPathByNode("frame/leftBtn/Label").getComponent(cc.Label));
this.titles.push(this.getPathByNode("frame/midBtn/Label").getComponent(cc.Label));
this.titles.push(this.getPathByNode("frame/rightBtn/Label").getComponent(cc.Label));
this.addButtonListen(this.getPathByNode("frame/TipBtn"), this, this.onTipBtn);
this.itemTemplate.addComponent(h.NewGFRender);
this.layout = this.content.getComponent(p.default);
var e = new cc.Component.EventHandler();
e.target = this.node;
e.component = "NewGFUI";
e.handler = "onRefreshEvent";
this.layout.refreshItemEvents.push(e);
this.changePageTitles(this.index);
(m.LoginMgr.checkMiniGame() || m.LoginMgr.checkMiniH5()) && (this.getPathByNode("frame/TipBtn").getComponent(cc.Widget).top += 120);
this.anim = cc.tween(this.updateNode).by(.5, {
position: cc.v3(0, 10)
}).by(.5, {
position: cc.v3(0, -10)
}).union().repeatForever().start();
};
e.prototype.start = function() {
if (!this.data) {
this.updateNode.active = !1;
a.GrowthModel.reqGrowUpData();
}
};
e.prototype.onBackBtn = function() {
g.PopUpMgr.removePopUp(this.node);
};
e.prototype.onTipBtn = function() {
u.default.show(d.getText(4302));
};
e.prototype.onChangeTypeBtn = function(t) {
if (this.loadF) {
switch (parseInt(t.node.tag1)) {
case 0:
this.index--;
break;

case 1:
this.index++;
}
this.index < 0 ? this.index = 0 : this.index > 1 && (this.index = 1);
if (this.index != a.GrowthModel.curIndex) {
this.changePage(this.index);
this.changePageTitles(this.index);
}
}
};
e.prototype.changePageTitles = function() {
var t = [ 4276, 7307 ];
this.titles[1].string = d.getText(t[this.index]);
this.index + 1 <= 1 ? this.titles[2].string = d.getText(t[this.index + 1]) : this.titles[2].string = "";
this.index - 1 >= 0 ? this.titles[0].string = d.getText(t[this.index - 1]) : this.titles[0].string = "";
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(c.EvName.UPDATE_GROUP_DATA_EVENT, this.onUpdateGroupDataEvent, this);
r.MessageCenter.on(c.EvName.GET_GROUP_DATA_EVENT, this.onActiveGrowthData, this);
r.MessageCenter.on(c.EvName.UPDATE_GROWTH_DATA_EVENT, this.onUpdateListDataEvent, this);
r.MessageCenter.on(c.EvName.GET_BIG_GROUP_DATA_EVENT, this.onGetBigGroupDataEvent, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(c.EvName.UPDATE_GROUP_DATA_EVENT, this.onUpdateGroupDataEvent, this);
r.MessageCenter.off(c.EvName.GET_GROUP_DATA_EVENT, this.onActiveGrowthData, this);
r.MessageCenter.off(c.EvName.UPDATE_GROWTH_DATA_EVENT, this.onUpdateListDataEvent, this);
r.MessageCenter.off(c.EvName.GET_BIG_GROUP_DATA_EVENT, this.onGetBigGroupDataEvent, this);
};
e.prototype.onUpdateGroupDataEvent = function(t, e) {
var o = parseInt(e) - 1;
o >= this.dataArr[this.index].length && (o -= this.dataArr[0].length);
this.dataArr[this.index][o][0] = 2;
for (var i = 0; i < this.content.children.length; i++) this.content.children[i].getComponent(h.NewGFRender).checkGet(parseInt(e));
r.MessageCenter.dispatch(c.EvName.REFRESH_CHARGE_SHOP_GOLD);
};
e.prototype.onActiveGrowthData = function(t, e) {
this.setData(e);
};
e.prototype.onGetBigGroupDataEvent = function(t, e) {
this.priceNum = e.buyPrice;
var o = [];
for (var i in e.growObj) {
e.growObj[i].push(i);
o.push(e.growObj[i]);
}
this.dataArr[1] = o;
this.changePage(this.index);
};
e.prototype.onUpdateListDataEvent = function() {
this.layout.changetotal(this.dataArr[this.index].length);
var t = 0 == a.GrowthModel.payStates[this.index];
this.updateNode.active = t;
};
e.prototype.setData = function(t) {
this.data = t.growObj;
this.priceNum = t.buyPrice;
var e = [];
for (var o in this.data) {
this.data[o].push(o);
e.push(this.data[o]);
}
this.dataArr[0] = e;
this.dataArr[1] = [];
this.changePage(this.index);
this.buyPrice.getComponent(cc.Label).string = this.priceNum.toString();
};
e.prototype.changePage = function(t) {
var e = this;
if (this.dataArr[t].length > 0) {
a.GrowthModel.curIndex = t;
for (var o = 0; o < this.bgs.length; o++) this.bgs[o].active = !1;
var i = 0 == a.GrowthModel.payStates[t];
i && this.setSpriteFrame(this.updateNode, [ "ui/event/growth_jiantou", "ui/zhounianqing/ling" ][this.index]);
this.updateNode.active = i;
if (this.updateNode.active) {
this.sprite.spriteFrame = this.imgAssets[t];
this.anim.stop();
this.updateNode.y = this.initY;
this.anim = cc.tween(this.updateNode).by(.5, {
position: cc.v3(0, 10)
}).by(.5, {
position: cc.v3(0, -10)
}).union().repeatForever().start();
}
this.bgs[t].active = !0;
this.layout.total(this.dataArr[t].length).then(function() {
e.loadF = !0;
});
} else 1 == t && a.GrowthModel.reqBigGrowUpData();
};
e.prototype.onRefreshEvent = function(t, e) {
var o = this.dataArr[this.index][e];
o && t && cc.isValid(t, !0) && t.show && t.show(o, e, this.itemCell);
};
e.prototype.onBuyMoneyEvent = function() {
if (0 == a.GrowthModel.payStates[this.index]) {
if (1 == this.index && 0 == a.GrowthModel.payStates[0]) {
u.default.show(d.getText(7355));
return;
}
var t = this, e = [ 4299, 7354 ], o = e[this.index], i = (e = [ 4298, 7307 ])[this.index];
u.default.show(d.getText(o), [ {
flag: 0,
name: d.getText("118")
}, {
flag: 1,
name: d.getText("4301")
} ], function(e) {
0 == e && (v.RoleBaseInfo.yuanbao < t.priceNum ? u.default.show(d.getText(8845)) : 0 == t.index ? a.GrowthModel.reqPayGrowUp() : 1 == t.index && a.GrowthModel.reqPayBigGrowUp());
}, d.getText(i));
}
};
e.prototype.onRemove = function(t) {
this.dataArr[this.index][t].splice(t, 1);
this.layout.total(this.dataArr[this.index].length);
};
return n([ I ], e);
}(l.UIComponent));
o.NewGFUI = b;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/gui/uicomponents/UISuperLayout": void 0,
"../../../scripts/gui/uicomponents/UISuperScrollView": void 0,
"../../../scripts/mgrs/LoginMgr": void 0,
"../../../scripts/models/GrowthModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0,
"./NewGFRender": "NewGFRender"
} ],