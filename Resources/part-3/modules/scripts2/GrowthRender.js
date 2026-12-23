GrowthRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "4389bDhjcpGwp+qNsN0ND7v", "GrowthRender");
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
o.GrowthRender = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/models/GrowthModel"), p = t("../../../scripts/mgrs/BundleMgr"), h = t("../../../scripts/core/ui/mgrs/PopUpMgr"), d = t("../../../scripts/mgrs/LayerMgr"), u = t("../../../scripts/mgrs/LoginMgr"), g = cc._decorator, f = g.ccclass, m = g.property, v = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.itemTemplate = null;
e.content = null;
e.moreIcon = null;
e.btnBg = null;
e.btnLabel = null;
e.asset = null;
e.sfs = [];
e.data = null;
e.tag = -1;
e.fx = 0;
e.fy = 0;
e.increment = cc.v2(0, 0);
e.idx = -1;
e.view = null;
e.verRolling = !1;
return e;
}
e.prototype.setData = function(t, e, o) {
this.view = o;
this.tag = e;
this.data = t;
if (t) {
this.idx = parseInt(t[7]);
this.loadItems();
} else cc.log("第" + e + "个数据加载过程中出错！");
};
e.prototype.loadItems = function() {
var t = this.data[1];
0 == t && (t += 1);
this.setSelectBtn();
this.content.removeAllChildren();
for (var e = 0; e < 4; e++) if (this.data[3 + e].length > 0) {
var o = a.getItem(this.data[3 + e][0], "item"), i = cc.instantiate(this.itemTemplate);
if (o) {
i.getComponent("RewardCellRender").setData(this.data[3 + e][0], !0, this.asset.getSpriteFrame("precious" + this.data[3 + e][0]));
i.getChildByName("Name").getComponent(cc.Label).string = c.getText(o.Name);
i.getChildByName("Amount").getComponent(cc.Label).string = this.data[3 + e][1];
if (u.LoginMgr.checkMiniGame()) {
i.getChildByName("Name").getComponent(cc.LabelOutline).width = 0;
i.getChildByName("Amount").getComponent(cc.LabelOutline).width = 0;
}
var s = i.getComponent(cc.Button);
this.addClickEvent(s, String(e));
}
this.content.addChild(i);
i.y = 0;
}
var n = this;
this.content.parent.getComponent(cc.Widget).updateAlignment();
var r = this.content.parent.width;
this.content.getComponent(cc.Layout).updateLayout();
if (this.content.getContentSize().width > r) {
this.moreIcon.active = !0;
this.content.on(cc.Node.EventType.TOUCH_MOVE, function(t) {
var e = n.content, o = t.getLocation();
if (o.x == n.fx || 0 == n.fx || n.verRolling) {
n.fx = o.x;
n.fy = o.y;
} else {
var i = e.getPosition(), s = o.x - n.fx;
n.increment.x += s;
n.increment.y += o.y - n.fy;
1 == n.view.enabled && n.increment.y > 5 && (n.verRolling = !0);
n.increment.x > 5 && (n.view.enabled = !1);
var a = i.x + s, c = -r / 2 - (e.width - r);
if (a > c && a < -r / 2) {
e.setPosition(cc.v2(a, i.y));
n.moreIcon.active = !0;
n.fx = o.x;
} else if (a < c) {
e.setPosition(cc.v2(c, i.y));
n.moreIcon.active = !1;
} else if (a > -r / 2) {
e.setPosition(cc.v2(-r / 2, i.y));
n.moreIcon.active = !0;
}
}
}, this);
this.content.on(cc.Node.EventType.TOUCH_CANCEL, function() {
n.fx = 0;
n.fy = 0;
n.verRolling = !1;
n.increment = cc.v2(0, 0);
n.view.enabled = !0;
}, this);
}
};
e.prototype.setSelectBtn = function() {
var t = this.data[1], e = a.getSkillLvData(t);
if (1 == this.data[0] && l.GrowthModel.payStates[l.GrowthModel.curIndex]) {
this.btnBg.getComponent(cc.Sprite).spriteFrame = this.sfs[0];
this.btnLabel.string = c.getText("593");
} else if (2 == this.data[0]) {
this.btnBg.getComponent(cc.Sprite).spriteFrame = this.sfs[1];
this.btnLabel.string = c.getText("791");
} else {
this.btnBg.getComponent(cc.Sprite).spriteFrame = this.sfs[2];
this.btnLabel.string = c.getText(e.SkillEvaluate) + "\nLv" + t.toString();
}
};
e.prototype.onSelected = function(t, e) {
var o = a.getItem(this.data[3 + parseInt(e)][0], "item"), i = this;
o && p.default.prefabs.load("comUI/tanchuang/CheckItem", cc.Prefab, function(t, e) {
var s = cc.instantiate(e);
s.getComponent("CheckItem").showDetail(o, i.asset.getSpriteFrame("precious" + o.ID));
h.PopUpMgr.addPopUp(s, d.LayerMgr.popUpLayer, 1, !0);
});
};
e.prototype.onGetEvt = function() {
1 == this.data[0] && l.GrowthModel.payStates[l.GrowthModel.curIndex] && (0 == l.GrowthModel.curIndex ? l.GrowthModel.reqGrowReward(this.idx) : l.GrowthModel.reqBigGrowReward(this.idx));
};
e.prototype.onSuccessReceived = function() {
this.data[0] = 2;
this.btnBg.getComponent(cc.Sprite).spriteFrame = this.sfs[1];
this.btnLabel.string = c.getText(791);
};
e.prototype.addClickEvent = function(t, e) {
var o = new cc.Component.EventHandler();
o.target = this.node;
o.component = "GrowthRender";
o.handler = "onSelected";
o.customEventData = e;
t.clickEvents.push(o);
};
n([ m(cc.Node) ], e.prototype, "itemTemplate", void 0);
n([ m(cc.Node) ], e.prototype, "content", void 0);
n([ m(cc.Node) ], e.prototype, "moreIcon", void 0);
n([ m(cc.Node) ], e.prototype, "btnBg", void 0);
n([ m(cc.Label) ], e.prototype, "btnLabel", void 0);
n([ m(cc.SpriteAtlas) ], e.prototype, "asset", void 0);
n([ m([ cc.SpriteFrame ]) ], e.prototype, "sfs", void 0);
return n([ f ], e);
}(r.UIComponent);
o.GrowthRender = v;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/mgrs/LoginMgr": void 0,
"../../../scripts/models/GrowthModel": void 0
} ],