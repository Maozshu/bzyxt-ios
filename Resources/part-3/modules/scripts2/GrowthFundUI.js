GrowthFundUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "071f2Tg0jhIP48CUfxjYekh", "GrowthFundUI");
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
o.GrowthFundUI = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/core/events/MessageCenter"), c = t("../../../scripts/models/GrowthModel"), l = t("../../../scripts/utils/EvName"), p = t("../../../scripts/gui/uicomponents/Alert"), h = t("../../../scripts/gui/uicomponents/UIComponent"), d = t("../../../scripts/core/ui/mgrs/PopUpMgr"), u = t("../../../scripts/models/RoleOtherInfo"), g = t("../../../scripts/mgrs/BundleMgr"), f = cc._decorator, m = f.ccclass, v = f.property, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.updateNode = null;
e.itemTemplate = null;
e.scrollView = null;
e.imgAssets = [];
e.sprite = null;
e.titles = [];
e.bgs = [];
e.initY = 0;
e.anim = null;
e.content = null;
e.idx = 0;
e.index = 0;
e.doLoad = !1;
e.itemList = [];
e.selectedItem = null;
e.selectTag = -1;
e.dataArr = [];
e.bigArr = null;
e.pages = [ 0, 1 ];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.content = this.scrollView.content;
};
e.prototype.start = function() {
this.itemList = [ [], [] ];
this.initY = this.updateNode.y;
this.anim = cc.tween(this.updateNode).by(.5, {
position: cc.v3(0, 10)
}).by(.5, {
position: cc.v3(0, -10)
}).union().repeatForever().start();
if (this.data) this.changePage(this.index); else {
this.updateNode.active = !1;
c.GrowthModel.reqGrowUpData();
}
this.titles[0].string = "";
this.titles[1].string = r.getText(4276);
this.titles[2].string = r.getText(7307);
this.updateNode.getComponent(cc.Widget).updateAlignment();
};
e.prototype.addEventListeners = function() {
a.MessageCenter.on(l.EvName.UPDATE_GROUP_DATA_EVENT, this.onUpdateGroupDataEvent, this);
a.MessageCenter.on(l.EvName.GET_GROUP_DATA_EVENT, this.onActiveGrowthData, this);
a.MessageCenter.on(l.EvName.UPDATE_GROWTH_DATA_EVENT, this.onUpdateListDataEvent, this);
a.MessageCenter.on(l.EvName.GET_BIG_GROUP_DATA_EVENT, this.onGetBigGroupDataEvent, this);
};
e.prototype.removeEventListeners = function() {
a.MessageCenter.off(l.EvName.UPDATE_GROUP_DATA_EVENT, this.onUpdateGroupDataEvent, this);
a.MessageCenter.off(l.EvName.GET_GROUP_DATA_EVENT, this.onActiveGrowthData, this);
a.MessageCenter.off(l.EvName.UPDATE_GROWTH_DATA_EVENT, this.onUpdateListDataEvent, this);
a.MessageCenter.off(l.EvName.GET_BIG_GROUP_DATA_EVENT, this.onGetBigGroupDataEvent, this);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.checkGetItems(0);
this.checkGetItems(1);
g.default.prefabs.release("storeUI/GrowthFundUI", cc.Prefab);
g.default.prefabs.release("activeUI/GrowthFundUI1", cc.Prefab);
a.MessageCenter.dispatch(l.EvName.UPDATA_MAIN_TITLE);
};
e.prototype.checkGetItems = function(t) {
var e = !1, o = this.dataArr[t];
if (o && 0 != o.length && 0 != c.GrowthModel.payStates[t]) {
for (var i = 0; i < o.length; i++) if (1 == o[i][0]) {
e = !0;
break;
}
var s = 0 == t ? 15 : 98;
e && u.RoleOtherInfo.canGetActiveIds.indexOf(s) < 0 ? u.RoleOtherInfo.canGetActiveIds.push(s) : !e && u.RoleOtherInfo.canGetActiveIds.indexOf(s) >= 0 && u.RoleOtherInfo.deleteActiveId(s);
}
};
e.prototype.setData = function(t) {
this.data = t;
var e = [];
for (var o in this.data) {
this.data[o].push(o);
e.push(this.data[o]);
}
this.dataArr[0] = e;
this.dataArr[1] = [];
};
e.prototype.onActiveGrowthData = function(t, e) {
this.setData(e);
this.changePage(this.index);
};
e.prototype.onGetBigGroupDataEvent = function(t, e) {
var o = [];
for (var i in e) {
e[i].push(i);
o.push(e[i]);
}
this.dataArr[1] = o;
this.changePage(this.index);
};
e.prototype.onUpdateListDataEvent = function() {
for (var t = 0; t < this.itemList[this.index].length; t++) this.itemList[this.index][t].getComponent("GrowthRender").setSelectBtn();
};
e.prototype.onUpdateGroupDataEvent = function() {
this.selectedItem.onSuccessReceived();
this.dataArr[this.index][this.selectTag][0] = 2;
a.MessageCenter.dispatch(l.EvName.REFRESH_CHARGE_SHOP_GOLD);
};
e.prototype.onGetBtn = function(t) {
this.selectedItem = t.target.getParent().getComponent("GrowthRender");
this.selectTag = this.selectedItem.tag;
this.selectedItem.onGetEvt();
};
e.prototype.onChangeTypeBtn = function(t, e) {
this.scrollView.stopAutoScroll();
this.scrollView.scrollToTop();
switch (Number(e)) {
case 0:
this.index--;
break;

case 1:
this.index++;
}
this.index < 0 ? this.index = 0 : this.index >= this.pages.length && (this.index = this.pages[this.pages.length - 1]);
if (this.index != c.GrowthModel.curIndex) {
this.doLoad = !1;
for (var o = 0; o < this.itemList[c.GrowthModel.curIndex].length; o++) this.itemList[c.GrowthModel.curIndex][o].active = !1;
this.changePage(this.index);
var i = [ 4276, 7307 ];
this.titles[1].string = r.getText(i[this.index]);
this.index + 1 < this.pages.length ? this.titles[2].string = r.getText(i[this.index + 1]) : this.titles[2].string = "";
this.index - 1 >= 0 ? this.titles[0].string = r.getText(i[this.index - 1]) : this.titles[0].string = "";
}
};
e.prototype.changePage = function(t) {
c.GrowthModel.curIndex = this.index;
for (var e = 0; e < this.bgs.length; e++) this.bgs[e].active = !1;
this.updateNode.active = 0 == c.GrowthModel.payStates[this.index];
if (this.updateNode.active) {
this.sprite.spriteFrame = this.imgAssets[this.index];
this.anim.stop();
this.updateNode.y = this.initY;
this.anim = cc.tween(this.updateNode).by(.5, {
position: cc.v3(0, 10)
}).by(.5, {
position: cc.v3(0, -10)
}).union().repeatForever().start();
}
this.bgs[t].active = !0;
if (this.dataArr[t].length && this.itemList[this.index].length != this.dataArr[t].length) {
if (this.itemList[this.index].length) for (e = 0; e < this.itemList[this.index].length; e++) this.itemList[this.index][e].active = !0;
this.idx = this.itemList[this.index].length;
this.doLoad = !0;
this.scrollView.stopAutoScroll();
} else if (this.itemList[this.index].length > 0) for (e = 0; e < this.itemList[this.index].length; e++) this.itemList[this.index][e].active = !0; else t == this.pages[1] && c.GrowthModel.reqBigGrowUpData();
};
e.prototype.onTipBtn = function() {
p.default.show(r.getText(4302));
};
e.prototype.onBackBtn = function() {
d.PopUpMgr.removePopUp(this.node);
};
e.prototype.onBuyMoneyEvent = function() {
0 == c.GrowthModel.payStates[this.index] && c.GrowthModel.reqGrowPayData();
};
e.prototype.update = function() {
if (this.doLoad) {
var t = this.dataArr[this.index], e = cc.instantiate(this.itemTemplate);
e.active = !0;
this.itemList[this.index].push(e);
this.content.addChild(e);
e.getComponent("GrowthRender").setData(t[this.idx], this.idx, this.scrollView);
this.idx++;
this.doLoad = this.idx < t.length;
}
};
n([ v(cc.Node) ], e.prototype, "updateNode", void 0);
n([ v(cc.Node) ], e.prototype, "itemTemplate", void 0);
n([ v(cc.ScrollView) ], e.prototype, "scrollView", void 0);
n([ v([ cc.SpriteFrame ]) ], e.prototype, "imgAssets", void 0);
n([ v(cc.Sprite) ], e.prototype, "sprite", void 0);
n([ v([ cc.Label ]) ], e.prototype, "titles", void 0);
n([ v([ cc.Node ]) ], e.prototype, "bgs", void 0);
return n([ m ], e);
}(h.UIComponent);
o.GrowthFundUI = y;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/models/GrowthModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],