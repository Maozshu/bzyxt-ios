OptionalGiftCell: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "82eb4rlJZdOipZRIGxpncH/", "OptionalGiftCell");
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
o.OptionalGiftCell = void 0;
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/mgrs/BundleMgr"), c = t("../../../scripts/mgrs/LocalStorageMgr"), l = t("../../../scripts/models/RoleOtherInfo"), p = t("../../../scripts/models/vos/RoleBaseInfo"), h = t("../../../scripts/gameconfigs/LangMgr"), d = t("../../../scripts/gameconfigs/CFMgr"), u = t("../../../scripts/core/events/MessageCenter"), g = t("../../../scripts/utils/EvName"), f = t("../../../scripts/gui/uicomponents/UIComponent"), m = t("../../../scripts/net/NetMgr"), v = t("../../../scripts/net/HttpConst"), y = t("../../../scripts/gui/uicomponents/Alert"), I = t("../../../scripts/mgrs/LayerMgr"), b = cc._decorator, C = b.ccclass, _ = b.property, M = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.y6Img = null;
e.y25Img = null;
e.y68Img = null;
e.y98Img = null;
e.labelList = [];
e.btnList = [];
e.costIcon = null;
e.buyBtn = null;
e.buyLabel = null;
e.titleLabel = null;
e.data = null;
e.configid = -1;
e.allSelected = !0;
e.paths = {};
e.name = null;
return e;
}
e.prototype.start = function() {
this.titleLabel.string = h.getText(this.name);
this.refreshNode(this.data.giftObj[this.configid]);
var t = "Y";
t += {
1001: 6,
1002: 25,
1003: 68,
1004: 98
}[this.configid];
this.labelList[3].string = String(this.data.normalArr[this.configid % 10 - 1][1]);
this.setSpriteFrame(this.costIcon, t);
};
e.prototype.addEventListeners = function() {
u.MessageCenter.on(g.EvName.SELECT_OPTIONAL_ID, this.onChooseItem, this);
};
e.prototype.removeEventListeners = function() {
u.MessageCenter.off(g.EvName.SELECT_OPTIONAL_ID, this.onChooseItem, this);
};
e.prototype.setData = function(t, e) {
this.data = e;
this.configid = t.id;
this.name = t.name;
this.addEventListeners();
};
e.prototype.onChooseItem = function() {
this.refreshNode(this.data.giftObj[this.configid]);
};
e.prototype.refreshNode = function(t) {
this.allSelected = !0;
var e = {}, o = c.LocalStorageMgr.getItem(p.RoleBaseInfo.roleID + l.RoleOtherInfo.giftendtime + "localGiftData");
o && (e = JSON.parse(o));
for (var i = 1; i <= 3; i++) if (t.hasOwnProperty("awardArr" + i)) {
this.btnList[i - 1].active = !0;
var s = "", n = [];
null != e && e[this.configid].hasOwnProperty("choose" + i) && (n = e[this.configid]["choose" + i]);
for (var r = 0; r < n.length; r++) {
var a = d.getItem(n[r][0], "item");
s = s + h.getText(a.Name) + "\n";
}
if ("" == s) {
this.allSelected = !1;
this.labelList[i - 1].string = h.getText(4474);
} else {
s = s.substr(0, s.length - 1);
this.labelList[i - 1].string = h.getText(s);
}
} else this.btnList[i - 1].active = !1;
1 == t.s || 0 == t.s && 1 == this.allSelected ? this.buyBtn.color = cc.color(255, 255, 255) : this.buyBtn.color = cc.color(155, 155, 155);
var u = "";
0 == t.s ? u = h.getText(118) : 1 == t.s && (u = h.getText(593));
this.buyLabel.string = u;
};
e.prototype.onSelected = function(t, e) {
var o = this;
a.default.prefabs.load("storeUI/OptionalGiftNode", cc.Prefab, function(t, i) {
var s = cc.instantiate(i);
s.getComponent("OptionalGiftNode").setData(o.data, o.configid, parseInt(e));
r.PopUpMgr.addPopUp(s, I.LayerMgr.popUpLayer);
});
};
e.prototype.onBuyBtn = function() {
if (0 == this.data.giftObj[this.configid].s) if (1 == this.allSelected) {
u.MessageCenter.dispatch(g.EvName.OPTIONAL_GIFTBAG_UPDATE, this.configid);
m.NetMgr.http.sendReqWithMask(v.HttpConst.GET_GIFT_PAY_DATA, {
roleID: p.RoleBaseInfo.roleID,
chooseid: this.configid
});
} else y.default.show(h.getText(4526)); else {
var t = {}, e = c.LocalStorageMgr.getItem(p.RoleBaseInfo.roleID + l.RoleOtherInfo.giftendtime + "localGiftData");
e && (t = JSON.parse(e));
for (var o = [], i = this.getArrNum(), s = 1; s <= i; s++) {
var n = [];
if (t[this.configid].hasOwnProperty("choose" + s)) for (var r = 0; r < t[this.configid]["choose" + s].length; r++) n.push(parseInt(t[this.configid]["choose" + s][r][0]));
o.push(n);
}
m.NetMgr.http.sendReqWithMask(v.HttpConst.RECEIVE_GIFT, {
roleID: p.RoleBaseInfo.roleID,
chooseid: this.configid,
chooseArr: o
});
}
};
e.prototype.getArrNum = function() {
for (var t = 0, e = 1; e <= 3; e++) this.data.giftObj[this.configid].hasOwnProperty("awardArr" + e) && t++;
return t;
};
e.prototype.getBuyItemID = function() {
return this.configid;
};
e.prototype.setBuyBtnState = function() {
this.buyBtn.getChildByName("paylabel").getComponent(cc.Label).string = h.getText(593);
this.data.giftObj[this.configid].s = 1;
};
e.prototype.setSpriteFrame = function(t, e) {
var o = this;
cc.assetManager.getBundle("store").load(e + "", cc.SpriteFrame, function(e, i) {
i.addRef();
if (cc.isValid(t, !0)) {
t.active = !0;
var s = t.getComponent(cc.Sprite);
if (s) {
o.paths[t.uuid] && o.paths[t.uuid].decRef();
o.paths[t.uuid] = i;
s.spriteFrame = i;
}
} else i.decRef();
});
};
e.prototype.onDestroy = function() {
this.removeEventListeners();
for (var t in this.paths) this.paths[t].decRef();
this.paths = {};
};
n([ _(cc.SpriteFrame) ], e.prototype, "y6Img", void 0);
n([ _(cc.SpriteFrame) ], e.prototype, "y25Img", void 0);
n([ _(cc.SpriteFrame) ], e.prototype, "y68Img", void 0);
n([ _(cc.SpriteFrame) ], e.prototype, "y98Img", void 0);
n([ _([ cc.Label ]) ], e.prototype, "labelList", void 0);
n([ _(cc.Node) ], e.prototype, "btnList", void 0);
n([ _(cc.Node) ], e.prototype, "costIcon", void 0);
n([ _(cc.Node) ], e.prototype, "buyBtn", void 0);
n([ _(cc.Label) ], e.prototype, "buyLabel", void 0);
n([ _(cc.Label) ], e.prototype, "titleLabel", void 0);
return n([ C ], e);
}(f.UIComponent);
o.OptionalGiftCell = M;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/mgrs/LocalStorageMgr": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/net/HttpConst": void 0,
"../../../scripts/net/NetMgr": void 0,
"../../../scripts/utils/EvName": void 0
} ],