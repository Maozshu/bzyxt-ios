InviteCellRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "389aaBS5dNErZBCkLsKnBpY", "InviteCellRender");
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
o.InviteCellRender = void 0;
var r = t("../../../scripts/models/HalloweenModel"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/gameconfigs/CFMgr"), l = t("../../../scripts/mgrs/BundleMgr"), p = t("../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../scripts/mgrs/LayerMgr"), d = cc._decorator, u = d.ccclass, g = d.property, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.btnLabel = null;
e.getButton = null;
e.itemTemplate = null;
e.content = null;
e.milepost = null;
e.scrollView = null;
e.moreIcon = null;
e.asset = null;
e.data = null;
e.tag = -1;
e.resList = [];
e.fx = 0;
e.fy = 0;
e.increment = cc.v2(0, 0);
e.idx = -1;
e.view = null;
e.verRolling = !1;
e.itemNameList = [];
return e;
}
e.prototype.onLoad = function() {
this.itemTemplate.removeFromParent(!1);
};
e.prototype.onDestroy = function() {
this.itemTemplate.destroy();
};
e.prototype.setData = function(t, e, o) {
this.tag = e;
this.data = t;
this.view = o;
this.loadItems();
};
e.prototype.loadItems = function() {
this.itemNameList = [];
var t = this.data[1];
0 == t && (t += 1);
this.setRewardTxtState(this.tag);
};
e.prototype.setRewardTxtState = function(t) {
var e = this, o = r.HalloweenModel.award, i = r.HalloweenModel.cardState, s = r.HalloweenModel.paperNum;
this.btnLabel.getComponent(cc.LabelOutline).enabled = !1;
this.getButton.node.active = !0;
this.getButton.interactable = !1;
this.milepost.active = !1;
this.tag = t;
if (o.hasOwnProperty(this.data[0])) {
var n = o[this.data[0]];
if (4 == n) this.btnLabel.string = a.getText("3792"); else if (n == this.tag && this.tag == i) {
this.btnLabel.string = a.getText("3791");
this.btnLabel.node.color = cc.color(75, 75, 75);
this.btnLabel.getComponent(cc.LabelOutline).enabled = !0;
} else if (this.tag <= i) {
this.getButton.interactable = !0;
this.btnLabel.string = a.getText("3790");
} else this.btnLabel.string = a.getText("4194");
} else if (this.tag > i) this.btnLabel.string = a.getText("4194"); else if (s >= parseInt(this.data[1])) {
this.getButton.interactable = !0;
this.btnLabel.string = a.getText("3790");
} else {
this.btnLabel.string = this.data[1];
this.getButton.node.active = !1;
this.milepost.active = !0;
}
this.content.removeAllChildren();
for (var l = [ cc.color(12, 157, 75), cc.color(11, 108, 184), cc.color(100, 33, 136), cc.color(238, 125, 90) ], p = 0; p < 4; p++) {
var h = c.getItem(this.data[2 + p][0], "item");
if (!h) return;
var d = p < this.tag, u = cc.instantiate(this.itemTemplate);
u.getComponent("RewardCellRender").setData(this.data[2 + p][0], d, this.asset.getSpriteFrame("precious" + this.data[2 + p][0]));
u.getChildByName("Name").getComponent(cc.Label).string = a.getText(d ? h.Name : 4194);
u.getChildByName("Name").color = l[p];
u.getChildByName("Amount").getComponent(cc.Label).string = d ? this.data[2 + p][1] : "";
u.getComponent(cc.Button).clickEvents[0].customEventData = String(p);
this.content.addChild(u);
this.itemNameList.push(u.getChildByName("Name").getComponent(cc.Label));
}
this.content.parent.getComponent(cc.Widget).updateAlignment();
var g = this.content.parent.width;
this.content.getComponent(cc.Layout).updateLayout();
if (this.content.getContentSize().width > g) {
this.moreIcon.active = !0;
this.content.on(cc.Node.EventType.TOUCH_MOVE, function(t) {
var o = e.content, i = t.getLocation();
if (i.x == e.fx || 0 == e.fx || e.verRolling) {
e.fx = i.x;
e.fy = i.y;
} else {
var s = o.getPosition(), n = i.x - e.fx;
e.increment.x += n;
e.increment.y += i.y - e.fy;
1 == e.view.enabled && e.increment.y > 10 && (e.verRolling = !0);
e.increment.x > 10 && (e.view.enabled = !1);
var r = s.x + n, a = -g / 2 - (o.width - g);
if (r > a && r < -g / 2) {
o.setPosition(cc.v2(r, s.y));
e.moreIcon.active = !0;
e.fx = i.x;
} else if (r < a) {
o.setPosition(cc.v2(a, s.y));
e.moreIcon.active = !1;
} else if (r > -g / 2) {
o.setPosition(cc.v2(-g / 2, s.y));
e.moreIcon.active = !0;
}
}
}, this);
this.content.on(cc.Node.EventType.TOUCH_CANCEL, function() {
e.fx = 0;
e.fy = 0;
e.verRolling = !1;
e.increment = cc.v2(0, 0);
e.view.enabled = !0;
}, this);
}
};
e.prototype.onSelected = function(t, e) {
var o = Number(e);
if (!(this.tag <= o)) {
var i = c.getItem(this.data[2 + o][0], "item"), s = this;
l.default.prefabs.load("comUI/tanchuang/CheckItem", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.getComponent("CheckItem").showDetail(i, s.asset.getSpriteFrame("precious" + i.ID));
p.PopUpMgr.addPopUp(o, h.LayerMgr.popUpLayer, 1, !0);
});
}
};
e.prototype.onTapSelect = function() {
var t = r.HalloweenModel.paperNum, e = r.HalloweenModel.award, o = r.HalloweenModel.cardState;
this.getButton.interactable = !1;
if (e.hasOwnProperty(this.data[0])) {
var i = e[this.data[0]];
if (o >= this.tag && o > i) {
if (4 == o) this.btnLabel.string = a.getText(3792); else {
this.btnLabel.node.color = cc.color(75, 75, 75);
this.btnLabel.getComponent(cc.LabelOutline).enabled = !0;
this.btnLabel.string = a.getText(3791);
}
r.HalloweenModel.reqGetInviteReward(this.data[0]);
}
} else if (t >= parseInt(this.data[1]) && o >= this.tag) {
r.HalloweenModel.reqGetInviteReward(this.data[0]);
if (4 == o) this.btnLabel.string = a.getText(3792); else {
this.btnLabel.node.color = cc.color(75, 75, 75);
this.btnLabel.getComponent(cc.LabelOutline).enabled = !0;
this.btnLabel.string = a.getText(3791);
}
var s = 4 == o ? " " + a.getText(3792) + " " : a.getText(3791);
this.btnLabel.string = s;
}
};
e.prototype.onSuccessReceived = function() {
this.data[0] = 2;
this.btnLabel.string = a.getText(791);
};
n([ g(cc.Label) ], e.prototype, "btnLabel", void 0);
n([ g(cc.Button) ], e.prototype, "getButton", void 0);
n([ g(cc.Node) ], e.prototype, "itemTemplate", void 0);
n([ g(cc.Node) ], e.prototype, "content", void 0);
n([ g(cc.Node) ], e.prototype, "milepost", void 0);
n([ g(cc.Node) ], e.prototype, "scrollView", void 0);
n([ g(cc.Node) ], e.prototype, "moreIcon", void 0);
n([ g(cc.SpriteAtlas) ], e.prototype, "asset", void 0);
return n([ u ], e);
}(cc.Component);
o.InviteCellRender = f;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/HalloweenModel": void 0
} ],