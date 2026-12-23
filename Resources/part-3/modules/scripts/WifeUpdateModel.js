WifeUpdateModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "315b7R1ym5CY5Q2GrYphKOh", "WifeUpdateModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.WifeUpdateModel = void 0;
var i = t("../gameconfigs/LangMgr"), n = t("../gameconfigs/CFMgr"), r = t("../core/events/MessageCenter"), a = t("../net/HttpConst"), s = t("../utils/EvName"), l = t("../gui/uicomponents/Alert"), c = t("./MarryModel"), p = t("../mgrs/StoryDialogMgr"), h = t("../net/NetMgr"), u = t("../mgrs/BundleMgr"), f = t("../core/ui/mgrs/PopUpMgr"), d = t("../mgrs/LayerMgr"), g = function() {
function e() {
this.fashionId = 0;
this.shopArray = {};
}
e.prototype.init = function() {
var e = this;
r.MessageCenter.on(a.HttpConst.UPGRADE_WIFE_LEVEL, function(t, e) {
if (1 == e.eRet) {
c.MarryModel.wifeUpdateData.lv = e.lv;
c.MarryModel.wifeUpdateData.exp = e.exp;
r.MessageCenter.dispatch(s.EvName.UPGRADE_WIFE_ITEM, {});
}
}, this);
r.MessageCenter.on(a.HttpConst.USE_WIFE_PROP, function(t, e) {
if (1 == e.eRet) {
var o = c.MarryModel.wifeUpdateData.lv, i = c.MarryModel.wifeUpdateData.exp, a = e.lv, l = e.exp;
c.MarryModel.wifeUpdateData.lv = e.lv;
c.MarryModel.wifeUpdateData.exp = e.exp;
for (var p = o; p < a; p++) {
var h = n.getItem(p, "partnerexp");
l += Math.floor(h.exp);
}
l -= i;
r.MessageCenter.dispatch(s.EvName.UPDATE_WIFE_IMAGE_EVENT, {
exp: l
});
}
}, this);
r.MessageCenter.on(a.HttpConst.GET_FASHION_SHOP, function(t, o) {
if (1 == (o = o).eRet && o.hasOwnProperty("shopArr")) {
for (var i = 0; i < o.shopArr.length; i++) {
var n = o.shopArr[i];
e.shopArray[n[0]] = [];
e.shopArray[n[0]] = n[1];
}
e.setCurFashion(c.MarryModel.wifeUpdateData.eid);
u.default.prefabs.load("comUI/ShopBgUI", cc.Prefab, function(t, e) {
var i = cc.instantiate(e);
f.PopUpMgr.addPopUp(i, d.LayerMgr.popUpLayer);
i.addComponent("ShowWifeBgUI").showWifeCoatWb(o.shopArr);
});
}
}, this);
r.MessageCenter.on(a.HttpConst.WEAR_FASHION, function(e, o) {
if (1 == (o = o).eRet) {
l.default.show(i.getText(3632));
c.MarryModel.wifeUpdateData.eid = o.fasionid;
if (parseInt(o.fasionid) > 0) {
if (!c.MarryModel.wifeUpdateData.fasion.hasOwnProperty(o.fasionid)) {
var a = c.MarryModel.getWifeNpcId(), h = n.getItem(a, "propose");
p.default.addDialogEvent(h.buy, 0);
}
c.MarryModel.wifeUpdateData.fasion[o.fasionid] = 1;
}
r.MessageCenter.dispatch(s.EvName.UPDATE_WIFE_FASHION_EVENT, {});
r.MessageCenter.dispatch(s.EvName.UPDATE_GLOD_EVENT, {});
Promise.resolve().then(function() {
return t("../../scripts3/utils3/EvName3");
}).then(function(t) {
r.MessageCenter.dispatch(t.EvName3.UPDATE_WIFE_ROLE_EVENT, o.fasionid);
});
} else l.default.show(i.getText(3633));
}, this);
};
e.prototype.reqUpgradeWifeLevel = function(t, e, o) {
h.NetMgr.http.sendReqWithMask(a.HttpConst.UPGRADE_WIFE_LEVEL, {
lv: t,
exp: e,
pot: o
});
};
e.prototype.reqUseItemLv = function(t) {
h.NetMgr.http.sendReqWithMask(a.HttpConst.USE_WIFE_PROP, {
propnum: t
});
};
e.prototype.reqGetFashionShop = function() {
h.NetMgr.http.sendReqWithMask(a.HttpConst.GET_FASHION_SHOP, {});
};
e.prototype.reqWearFashion = function() {
var t = c.MarryModel.wifeUpdateData.fasion;
if (0 == this.fashionId || t.hasOwnProperty(this.fashionId)) h.NetMgr.http.sendReqWithMask(a.HttpConst.WEAR_FASHION, {
fasionid: this.fashionId
}); else {
var e = this.shopArray[this.fashionId], o = n.getItem(e[0], "item"), r = i.getText(o.Name) + " x" + e[1], s = i.getText(3634).replace(/\[1\]/, r), p = this;
l.default.show(s, [ {
flag: 0,
name: i.getText("332")
}, {
flag: 1,
name: i.getText("333")
} ], function(t) {
0 == t && h.NetMgr.http.sendReqWithMask(a.HttpConst.WEAR_FASHION, {
fasionid: p.fashionId
});
});
}
};
e.prototype.saveWifeFashion = function() {
h.NetMgr.http.sendReqWithMask(a.HttpConst.WEAR_FASHION, {
fasionid: this.fashionId
});
};
e.prototype.setCurFashion = function(t) {
this.fashionId = t;
};
e.prototype.getCurFashion = function() {
return this.fashionId;
};
e.prototype.showUserWifeProp = function() {
var t = n.getConstByID("143");
p.default.addBuyItemUI({
itemId: t
}, 17);
};
e.prototype.showDialog = function(t) {
var e = this, o = c.MarryModel.getWifeNpcId(), i = n.getItem(o, "propose"), r = n.getCfItem(t, "partnerfashion");
c.MarryModel.wifeUpdateData.fasion.hasOwnProperty(this.fashionId) || p.default.addSpecialDialog(i.shop, 0, function() {
var t = setTimeout(function() {
clearTimeout(t);
p.default.addDialogEvent(r.buy, 0, null, function() {
e.reqWearFashion();
}, function() {
var t = setTimeout(function() {
clearTimeout(t);
p.default.addDialogEvent(i.notbuy, 0);
}, 20);
});
}, 20);
});
};
return e;
}();
o.WifeUpdateModel = new g();
cc._RF.pop();
}, {
"../../scripts3/utils3/EvName3": void 0,
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../mgrs/StoryDialogMgr": "StoryDialogMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./MarryModel": "MarryModel"
} ],