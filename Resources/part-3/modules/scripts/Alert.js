Alert: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "9e7f3BoCJlEf6O34D5RdRpD", "Alert");
Object.defineProperty(o, "__esModule", {
value: !0
});
var i = t("../../core/ui/mgrs/PopUpMgr"), n = t("../../mgrs/BundleMgr"), r = t("../../mgrs/LayerMgr"), a = t("../../models/InventoryModel"), s = t("../../models/vos/RoleBaseInfo"), l = function() {
function t() {}
t.show1 = function(t) {
var e;
e = "string" == typeof t ? {
msg: t
} : t;
this._showing || this.alertArr.length > 0 ? this.alertArr.push(e) : this._showAlert(e);
};
t._showNext = function() {
var t = this.alertArr.shift();
void 0 === t ? this._showing = !1 : this._showAlert(t);
};
t._showAlert = function(t) {
this._showing = !0;
var e = t.btns ? t.btns : null, o = t.title ? t.title : "", a = !!t.titleBg && t.titleBg, s = void 0 === t.autoClose || t.autoClose, l = this;
n.default.prefabs.load("Alert", cc.Prefab, function(n, c) {
var p = cc.instantiate(c);
i.PopUpMgr.addPopUp(p, r.LayerMgr.topLayer, i.Modal.Translucent, s, !1, t.onAutoClose);
var h = p.addComponent("AlertScript");
h.setTitle(o);
a && h.setTitleTopLabel(o);
h.setContent(t.msg);
h.setBtns(e, t.onClick);
h.setCloseCB(function() {
t.onClose && t.onClose();
l._showNext();
});
});
};
t.show = function(t, e, o, a, s, l, c) {
void 0 === e && (e = null);
void 0 === a && (a = "");
void 0 === s && (s = !0);
void 0 === l && (l = !1);
void 0 === o && (o = null);
void 0 === a && (a = "");
void 0 === s && (s = !0);
void 0 === l && (l = !1);
return new Promise(function(p) {
n.default.prefabs.load("Alert", cc.Prefab, function(n, h) {
var u = cc.instantiate(h);
i.PopUpMgr.addPopUp(u, r.LayerMgr.topLayer, i.Modal.Translucent, s, !1, c);
var f = u.addComponent("AlertScript");
f.setTitle(a);
l && f.setTitleTopLabel(a);
f.setContent(t);
f.setBtns(e, o);
p(u);
});
});
};
t.popLayer = function(t, e, o, a, s) {
void 0 === o && (o = "");
void 0 === a && (a = !0);
void 0 === s && (s = !1);
var l = null;
void 0 === e && (e = null);
void 0 === o && (o = "");
void 0 === a && (a = !0);
void 0 === s && (s = !1);
n.default.prefabs.load("Alert", cc.Prefab, function(n, c) {
var p = cc.instantiate(c);
e ? i.PopUpMgr.addPopUp(p, r.LayerMgr.topLayer, i.Modal.Translucent, a, !0, e) : i.PopUpMgr.addPopUp(p, r.LayerMgr.topLayer, i.Modal.Translucent, a);
var h = p.addComponent("AlertScript");
h.setTitle(o);
s && h.setTitleTopLabel(o);
h.setContent(t);
l = p;
});
return l;
};
t.showScrollConten = function(t, e, o, a, s, l, c) {
void 0 === e && (e = null);
void 0 === a && (a = "");
void 0 === s && (s = !0);
void 0 === l && (l = !1);
void 0 === c && (c = 500);
void 0 === o && (o = null);
void 0 === a && (a = "");
void 0 === s && (s = !0);
void 0 === l && (l = !1);
return new Promise(function(p) {
n.default.prefabs.load("Alert", cc.Prefab, function(n, h) {
var u = cc.instantiate(h);
i.PopUpMgr.addPopUp(u, r.LayerMgr.topLayer, i.Modal.Translucent, s);
var f = u.addComponent("AlertScript");
f.setTitle(a);
l && f.setTitleTopLabel(a);
f.setScrollContent(t, c);
f.setScrollBtns(e, o);
p(u);
});
});
};
t.showReward = function(t, e, o, a, s, l, c, p, h) {
void 0 === s && (s = null);
void 0 === c && (c = "123");
void 0 === p && (p = "");
n.default.prefabs.load("RewardUI", cc.Prefab, function(n, u) {
var f = cc.instantiate(u);
i.PopUpMgr.addPopUp(f, r.LayerMgr.topLayer, 1, !0);
f.addComponent("RewardUI").setRewardContent(t, o, e, a, s, l, h, c, p);
});
};
t.showRewardFeel = function(t, e) {
n.default.prefabs.load("RewardUI", cc.Prefab, function(o, n) {
var a = cc.instantiate(n);
i.PopUpMgr.addPopUp(a, r.LayerMgr.topLayer, 1, !0);
a.addComponent("RewardUI").showRewardLikeness(t, e);
});
};
t.showManDarinDuckInfo = function(t) {
n.default.prefabs.load("marrySystem/MandarinDuckInfo", cc.Prefab, function(e, o) {
var n = cc.instantiate(o);
i.PopUpMgr.addPopUp(n, r.LayerMgr.topLayer, 1, !0, 1);
n.addComponent("MandarinDuckInfo").setData(t);
});
};
t.showUseItemSelectNumDialog = function(t) {
n.default.prefabs.load("comUI/tanchuang/ChooseItemUI", cc.Prefab, function(e, o) {
var n = cc.instantiate(o);
i.PopUpMgr.addPopUp(n, r.LayerMgr.topLayer, 1, !0, 1);
n.addComponent("UseItemDialog").setData(t);
});
};
t.showBatchSelectDialog = function(t) {
a.InventoryModel.resetBatchData();
a.InventoryModel.batchItemNum = s.RoleBaseInfo.getItemNum(t[0]);
n.default.prefabs.load("itemsUI/BatchSelectRewardUI", cc.Prefab, function(e, o) {
var n = cc.instantiate(o);
n.getComponent("BatchSelectRewardUI").setData(t);
i.PopUpMgr.addPopUp(n, r.LayerMgr.topLayer, 1, !0);
});
};
t.showSaleShopSelectNumDialog = function(t) {
n.default.prefabs.load("comUI/tanchuang/SellSelect", cc.Prefab, function(e, o) {
var n = cc.instantiate(o);
i.PopUpMgr.addPopUp(n, r.LayerMgr.topLayer, 1, !0, 1);
n.addComponent("SaleShopDialog").setData(t);
});
};
t.showSaleShopItemListDialog = function(t) {
n.default.prefabs.load("shopUI/SaleShopItemListDialog", cc.Prefab, function(e, o) {
var n = cc.instantiate(o);
i.PopUpMgr.addPopUp(n, r.LayerMgr.topLayer, 1, !1, 1);
n.getComponent("SaleShopItemListDialog").setData(t);
});
};
t.showGambingBuyChipDialog = function(t) {
n.default.prefabs.load("comUI/tanchuang/SellSelect", cc.Prefab, function(e, o) {
var n = cc.instantiate(o);
i.PopUpMgr.addPopUp(n, r.LayerMgr.topLayer, 1, !0, 1);
n.addComponent("GambingBuyChipDialog").setData(t);
});
};
t.showToggle = function(t, e, o, a, s, l, c) {
void 0 === e && (e = null);
void 0 === a && (a = null);
void 0 === s && (s = "");
void 0 === l && (l = !0);
void 0 === c && (c = !1);
void 0 === o && (o = null);
void 0 === s && (s = "");
void 0 === l && (l = !0);
void 0 === c && (c = !1);
return new Promise(function(p) {
n.default.prefabs.load("activeUI/chuochuoAlert", cc.Prefab, function(n, h) {
var u = cc.instantiate(h);
i.PopUpMgr.addPopUp(u, r.LayerMgr.topLayer, i.Modal.Translucent, l);
var f = u.addComponent("chuochuoAlert");
f.setTitle(s);
c && f.setTitleTopLabel(s);
f.setContent(t);
f.setBtns(e, o);
f.setTag(a);
f.setToggleLabel(a);
p(u);
});
});
};
t.showPrompt = function(t, e, o) {
void 0 === o && (o = 3);
return new Promise(function(a) {
n.default.prefabs.load("comUI/PromptUI", cc.Prefab, function(n, s) {
var l = cc.instantiate(s);
i.PopUpMgr.addPopUp(l, r.LayerMgr.popUpLayer);
var c = l.addComponent("PromptUI");
c.setData(t, !0, null, function() {
e && e();
});
c.setClickTime(o);
a(l);
});
});
};
t.popText = function(t, e) {
var o = t.outWidth, i = new cc.Node(), n = i.addComponent(cc.Label);
i.setAnchorPoint(.5, .5);
i.setPosition(0, t.startY ? t.startY : 0);
i.color = t.color ? t.color : cc.color(0, 0, 0, 255);
n.fontSize = t.fontSize ? t.fontSize : 25;
n.string = t.str;
if (o) {
var a = t.outColor ? t.outColor : cc.color(255, 255, 255, 255), s = i.addComponent(cc.LabelOutline);
s.width = o;
s.color = a;
}
r.LayerMgr.bulletTitleLayer.addChild(i);
cc.tween(i).to(t.time ? t.time : 2, {
position: cc.v3(0, t.toY ? t.toY : 150, 0),
opacity: t.opacity ? t.opacity : 255
}).call(function() {
i.removeFromParent();
i.destroy();
e && e();
}).start();
return i;
};
t.showRewardWithIcon = function(t, e) {
n.default.prefabs.load("ShowRewardUI", cc.Prefab, function(o, n) {
var a = cc.instantiate(n), s = a.addComponent("ShowRewardUI");
i.PopUpMgr.addPopUp(a, r.LayerMgr.topLayer, i.Modal.Translucent, !0, void 0, e);
s.showRewards(t.items);
t.btnArr && s.setBtns(t.btnArr, t.onClick);
s.setTitle(t.title, t.des, t.bottomStr);
});
};
t.showRich = function(t) {
var e, o = void 0 === (e = "string" == typeof t ? {
msg: t
} : t).autoClose || e.autoClose;
n.default.prefabs.load("RichAlert", cc.Prefab, function(t, n) {
var a = cc.instantiate(n), s = a.addComponent("RichAlert");
i.PopUpMgr.addPopUp(a, r.LayerMgr.topLayer, i.Modal.Translucent, o, !1, e.onAutoClose);
s.showMsg(e);
});
};
t._showing = !1;
t.alertArr = [];
return t;
}();
o.default = l;
cc._RF.pop();
}, {
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../mgrs/BundleMgr": "BundleMgr",
"../../mgrs/LayerMgr": "LayerMgr",
"../../models/InventoryModel": "InventoryModel",
"../../models/vos/RoleBaseInfo": "RoleBaseInfo"
} ],