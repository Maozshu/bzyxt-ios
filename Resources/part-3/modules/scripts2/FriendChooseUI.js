FriendChooseUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "72e247nbJ1OuIodoUkdt4qt", "FriendChooseUI");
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
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/models/PartnerModel"), c = t("../../../scripts/gui/uicomponents/UIComponent"), l = cc._decorator, p = l.ccclass, h = (l.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "friendUI/FriendChooseUI";
e.list = null;
e.itemRender = null;
e.teamNodes = [];
e.backBtn = null;
e.PartnerData = [];
e.mapPartnerId = [ 0, 0, 0 ];
e.mapPartnerIndexId = [ -1, -1, -1 ];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.list = this.getPathByNode("Bg/frame2/bg/ScrollView/view/content");
this.itemRender = this.getPathByNode("Bg/frame2/bg/friendicon");
this.backBtn = this.getPathByNode("Bg/CButton");
this.addButtonListen(this.backBtn, this, this.onBackBtn);
this.teamNodes = [];
this.teamNodes.push(this.getPathByNode("Bg/frame1/friend2/unreadySprite"));
this.teamNodes.push(this.getPathByNode("Bg/frame1/friend1/unreadySprite"));
this.teamNodes.push(this.getPathByNode("Bg/frame1/friend3/unreadySprite"));
for (var e = 0; e < this.teamNodes.length; e++) this.addButtonListen(this.teamNodes[e].parent, this, this.offSelected, e);
};
e.prototype.start = function() {
this.showList();
};
e.prototype.showList = function() {
this.list.removeAllChildren();
this.PartnerData = a.PartnerModel.curPartnerData.slice(0);
this.mapPartnerId = a.PartnerModel.mapPartnerNpcId.slice(0);
for (var t = 0; t < this.PartnerData.length; ++t) {
var e = cc.instantiate(this.itemRender);
e.active = !0;
this.list.addChild(e);
e.addComponent("FriendRender").setData(this.PartnerData[t]);
this.addButtonListen(e, this, this.onSelected, t);
1 == this.PartnerData[t][1] && (this.mapPartnerIndexId[this.PartnerData[t][2] - 1] = t);
}
for (t = 0; t < this.mapPartnerId.length; ++t) {
var o = this.teamNodes[t].addComponent("PartnerNpc");
o.setShopState(0);
if (this.mapPartnerId[t] > 0) {
o.partnerId = this.mapPartnerId[t];
this.teamNodes[t].active = !0;
} else this.teamNodes[t].active = !1;
}
};
e.prototype.offSelected = function(t) {
var e = t.node.tag1;
if (this.mapPartnerId[e] > 0) {
var o = this.mapPartnerIndexId[e];
this.teamNodes[e].active = !1;
this.PartnerData[o][1] = 0;
this.PartnerData[o][2] = 0;
this.list.children[o].getComponent("FriendRender").setData(this.PartnerData[o]);
this.mapPartnerId[e] = 0;
this.mapPartnerIndexId[e] = -1;
}
};
e.prototype.onSelected = function(t) {
var e = t.node.tag1;
if (0 == this.PartnerData[e][1]) {
var o = this.addMapPartner(this.PartnerData[e][0]);
if (o >= 0) {
this.teamNodes[o].getComponent("PartnerNpc").setShopState(this.PartnerData[e][0]);
this.mapPartnerId[o] = this.PartnerData[e][0];
this.PartnerData[e][1] = 1;
this.PartnerData[e][2] = o + 1;
this.mapPartnerIndexId[o] = e;
t.node.getComponent("FriendRender").setData(this.PartnerData[e]);
}
} else this.teamNodes[this.PartnerData[e][2] - 1].getComponent("PartnerNpc").playPerform();
};
e.prototype.addMapPartner = function(t) {
for (var e = 0; e < this.mapPartnerId.length; ++e) if (0 == this.mapPartnerId[e]) {
this.mapPartnerId[e] = t;
return e;
}
return -1;
};
e.prototype.onBackBtn = function() {
for (var t = [], e = 0; e < this.mapPartnerIndexId.length; ++e) this.mapPartnerIndexId[e] >= 0 && t.push(this.PartnerData[this.mapPartnerIndexId[e]]);
a.PartnerModel.reqUpPartnerQueue(t);
r.PopUpMgr.removePopUp(this.node);
};
return n([ p ], e);
}(c.UIComponent));
o.default = h;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/PartnerModel": void 0
} ],