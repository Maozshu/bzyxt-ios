ShowRewardUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "dc5aaoQF/xC26VETTuupten", "ShowRewardUI");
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
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/mgrs/BundleMgr"), l = t("../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../scripts/mgrs/LayerMgr"), u = cc._decorator.ccclass, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.titleLay = null;
e.bottomLay = null;
e.bottomLay2 = null;
e.title = null;
e.tDes = null;
e.upLine = null;
e.downLine = null;
e.sv = null;
e.content = null;
e.lineTemplate = null;
e.itemTemplate = null;
e.btnTemplate = null;
e.spBtnTemplate = null;
e.bottomTxt = null;
e.btnBoxes = {};
e.btnCallback = null;
e._btns = [];
e.maxBtnNum = 4;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.titleLay = this.getPathByNode("bg/titleLay");
this.bottomLay = this.getPathByNode("bg/bottomLay");
this.bottomLay2 = this.getPathByNode("bg/bottomLay2");
this.title = this.getPathByNode("bg/titleLay/title").getComponent(cc.Label);
this.tDes = this.getPathByNode("bg/titleLay/des").getComponent(cc.Label);
this.upLine = this.getPathByNode("bg/line1");
this.downLine = this.getPathByNode("bg/line2");
this.sv = this.getPathByNode("bg/scrollview");
this.content = this.getPathByNode("bg/scrollview/view/content");
this.lineTemplate = this.getPathByNode("Line");
this.itemTemplate = this.getPathByNode("Item");
this.btnTemplate = this.getPathByNode("Btn");
this.spBtnTemplate = this.getPathByNode("CostBtn");
this.bottomTxt = this.getPathByNode("bg/bottomLay2/txt").getComponent(cc.Label);
for (var e = 1; e <= 3; e++) {
var o = this.getPathByNode("bg/bottomLay/Node" + e);
this.btnBoxes[e] = o;
}
};
e.prototype.showRewards = function(t) {
for (var e = Object.keys(t), o = Math.ceil(e.length / 3), i = 0; i < o; i++) {
var s = cc.instantiate(this.lineTemplate);
this.content.addChild(s);
for (var n = 0; n < 3; n++) {
var r = 3 * i + n;
if (r >= e.length) break;
var p = parseInt(e[r]), l = t[p], h = a.getItem(p, "item"), u = cc.instantiate(this.itemTemplate);
s.getChildByName("p_" + n).addChild(u);
this.addButtonListen(u, this, this.onClickItem, p);
u.getChildByName("Name").getComponent(cc.Label).string = c.getText(h.Name) + "*" + l;
this.setItemSprite(u.getChildByName("Icon"), p);
}
}
this.content.getComponent(cc.Layout).updateLayout();
};
e.prototype.setTitle = function(t, e, o) {
void 0 === t && (t = "");
void 0 === e && (e = "");
void 0 === o && (o = "");
this.title.string = t;
this.tDes.string = e;
this.bottomTxt.string = o;
this.bottomLay.active = this._btns.length > 0 || o.length <= 0;
this.bottomLay2.active = o.length > 0;
};
e.prototype.setBtns = function(t, e) {
var o = t.length;
if (o > this.maxBtnNum) {
o = this.maxBtnNum;
cc.error("按钮最大数量为" + this.maxBtnNum);
} else if (o <= 0) {
cc.error("没有设置数量");
return;
}
this.btnCallback = e;
for (var i = this.btnBoxes[o].children, s = 0; s < o; s++) {
var n = t[s], r = void 0;
r = n.costType > 0 && n.cost > 0 ? this.addCostBtn(n, i[s]) : this.addNormalBtn(n, i[s]);
n.hasOwnProperty("enabled") && (r.getComponent(cc.Button).interactable = n.enabled);
r.setPosition(0, 0);
this.addButtonListen(r, this, this.onClickBtn, s);
this._btns.push(r);
}
};
e.prototype.addNormalBtn = function(t, e) {
var o = cc.instantiate(this.btnTemplate);
e.addChild(o);
o.active = !0;
var i = o.getChildByName("title").getComponent(cc.Label);
i.string = t.name;
i._forceUpdateRenderData();
if ("LbNode" == i.node.parent.name) {
if (i.node.width + 10 > o.width) {
i.node.parent.width = 220;
i.node.parent.parent.width = 250;
}
} else o.getComponent(cc.Layout).enabled = i.node.width + 10 > o.width;
return o;
};
e.prototype.addCostBtn = function(t, e) {
var o = cc.instantiate(this.spBtnTemplate);
o.getChildByName("title").getComponent(cc.Label).string = t.name;
o.getChildByName("cost").getComponent(cc.Label).string = t.cost;
o.getChildByName("gold").active = 1 == t.costType;
o.getChildByName("yuanbao").active = 2 == t.costType;
e.addChild(o);
o.active = !0;
return o;
};
e.prototype.onClickBtn = function(t) {
if (this.btnCallback) {
var e = t.node.tag1;
this.btnCallback(e);
}
l.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickItem = function(t) {
var e = t.node.tag1, o = a.getItem(e, "item");
p.default.prefabs.load("comUI/tanchuang/CheckItem", cc.Prefab, function(e, i) {
var s = cc.instantiate(i);
s.getComponent("CheckItem").showDetail(o, t.node.getChildByName("Icon").getComponent(cc.Sprite).spriteFrame);
l.PopUpMgr.addPopUp(s, h.LayerMgr.topLayer, 1, !0);
});
};
return n([ u ], e);
}(r.UIComponent);
o.default = d;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0
} ],