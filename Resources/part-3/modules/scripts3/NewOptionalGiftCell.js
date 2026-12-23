NewOptionalGiftCell: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "3f4b0ncw6hLG5AvqxApu0e0", "NewOptionalGiftCell");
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
o.NewOptionalGiftCell = void 0;
var r = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../../scripts/mgrs/BundleMgr"), c = t("../../../../scripts/mgrs/LocalStorageMgr"), p = t("../../../../scripts/models/RoleOtherInfo"), l = t("../../../../scripts/models/vos/RoleBaseInfo"), h = t("../../../../scripts/gameconfigs/LangMgr"), u = t("../../../../scripts/gameconfigs/CFMgr"), d = t("../../../../scripts/core/events/MessageCenter"), g = t("../../../../scripts/utils/EvName"), m = t("../../../../scripts/gui/uicomponents/UIComponent"), f = t("../../../../scripts/net/NetMgr"), y = t("../../../../scripts/net/HttpConst"), v = t("../../../../scripts/gui/uicomponents/Alert"), _ = t("../../../../scripts/mgrs/LayerMgr"), M = t("../../../../scripts/models/StoreModel"), C = t("../../../../scripts/gameconfigs/AppData"), I = cc._decorator, b = I.ccclass, N = I.property, T = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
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
e.nameStr = null;
e.configDatas = {};
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
for (var e = 1; e < 4; e++) {
var o = this.getPathByNode("buy" + e + "/buy" + e + "label");
this.labelList[e - 1] = o.getComponent(cc.Label);
}
this.buyLabel = this.getPathByNode("PayBtn/paylabel").getComponent(cc.Label);
this.titleLabel = this.getPathByNode("title/GiftName").getComponent(cc.Label);
};
e.prototype.start = function() {
this.titleLabel.string = h.getText(this.nameStr);
this.refreshNode(this.data.giftObj[this.configid]);
this.labelList[3].string = String(this.data.giftObj[this.configid].a);
var t = cc.assetManager.getBundle("store"), e = "YuanbaoPrice";
"en" == C.lang && (e = "YuanbaoPrice_en");
this.setSpriteFrameName(this.costIcon, e, this.configDatas.picture, null, t);
};
e.prototype.addEventListeners = function() {
d.MessageCenter.on(g.EvName.SELECT_OPTIONAL_ID, this.onChooseItem, this);
};
e.prototype.removeEventListeners = function() {
d.MessageCenter.off(g.EvName.SELECT_OPTIONAL_ID, this.onChooseItem, this);
};
e.prototype.setData = function(t, e) {
this.configDatas = t;
this.data = e;
this.configid = t.id;
this.nameStr = t.name;
this.addEventListeners();
};
e.prototype.onChooseItem = function() {
this.refreshNode(this.data.giftObj[this.configid]);
};
e.prototype.refreshNode = function(t) {
this.allSelected = !0;
var e = {}, o = c.LocalStorageMgr.getItem(l.RoleBaseInfo.roleID + p.RoleOtherInfo.giftendtime + "localGiftData");
o && (e = JSON.parse(o));
for (var i = 1; i <= 3; i++) if (t.hasOwnProperty("awardArr" + i)) {
this.btnList[i - 1].active = !0;
var s = "", n = [];
null != e && e[this.configid].hasOwnProperty("choose" + i) && (n = e[this.configid]["choose" + i]);
for (var r = 0; r < n.length; r++) {
var a = u.getItem(n[r][0], "item");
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
1 == t.s || 0 == t.s && this.allSelected ? this.buyBtn.color = cc.color(255, 255, 255) : this.buyBtn.color = cc.color(155, 155, 155);
var d = "";
0 == t.s ? d = h.getText(118) : 1 == t.s && (d = h.getText(593));
this.buyLabel.string = d;
};
e.prototype.onSelected = function(t, e) {
var o = this;
a.default.prefabs.load("storeUI/NewOptionalGiftNode", cc.Prefab, function(t, i) {
var s = cc.instantiate(i);
r.PopUpMgr.addPopUp(s, _.LayerMgr.popUpLayer);
s.getComponent("NewOptionalGiftNode").setData(o.data, o.configid, parseInt(e));
});
};
e.prototype.onBuyBtn = function() {
if (0 == this.data.giftObj[this.configid].s) if (1 == this.allSelected) {
d.MessageCenter.dispatch(g.EvName.OPTIONAL_GIFTBAG_UPDATE, this.configid);
var t = this, e = u.getItem(this.configid, "yuanbao_optional_gift");
if (l.RoleBaseInfo.yuanbao >= e.yuanbao_price) {
var o = h.getText("6001149").replace(/\[1\]/, e.yuanbao_price).replace(/\[2\]/, h.getText(this.nameStr));
v.default.show(o, [ {
flag: 0,
name: h.getText("118")
}, {
flag: 1,
name: h.getText("682")
} ], function(e) {
0 == e && t.reqCostyb();
});
} else v.default.show(h.getText("8845"), [ {
flag: 0,
name: h.getText("9061")
}, {
flag: 1,
name: h.getText("3387")
} ], function(t) {
0 == t && M.StoreModel.reqStoreList({
type: 8,
back: M.StoreModel.chargeShopUI ? 0 : 1
});
});
} else v.default.show(h.getText(4526));
};
e.prototype.reqCostyb = function() {
var t = {}, e = c.LocalStorageMgr.getItem(l.RoleBaseInfo.roleID + p.RoleOtherInfo.giftendtime + "localGiftData");
e && (t = JSON.parse(e));
for (var o = [], i = this.getArrNum(), s = 1; s <= i; s++) {
var n = [];
if (t[this.configid].hasOwnProperty("choose" + s)) for (var r = 0; r < t[this.configid]["choose" + s].length; r++) n.push(parseInt(t[this.configid]["choose" + s][r][0]));
o.push(n);
}
f.NetMgr.http.sendReqWithMask(y.HttpConst.NEW_OPTIONAL_BUY_GIFT, {
roleID: l.RoleBaseInfo.roleID,
chooseid: this.configid,
chooseArr: o
});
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
n([ N([ cc.Label ]) ], e.prototype, "labelList", void 0);
n([ N(cc.Node) ], e.prototype, "btnList", void 0);
n([ N(cc.Node) ], e.prototype, "costIcon", void 0);
n([ N(cc.Node) ], e.prototype, "buyBtn", void 0);
n([ N(cc.Label) ], e.prototype, "buyLabel", void 0);
n([ N(cc.Label) ], e.prototype, "titleLabel", void 0);
return n([ b ], e);
}(m.UIComponent);
o.NewOptionalGiftCell = T;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/AppData": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/mgrs/LocalStorageMgr": void 0,
"../../../../scripts/models/RoleOtherInfo": void 0,
"../../../../scripts/models/StoreModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/net/HttpConst": void 0,
"../../../../scripts/net/NetMgr": void 0,
"../../../../scripts/utils/EvName": void 0
} ],