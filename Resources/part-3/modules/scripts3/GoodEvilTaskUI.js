GoodEvilTaskUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e4f05+KhkBMaJfpULBQtkiF", "GoodEvilTaskUI");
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
o.GoodEvilTaskUI = void 0;
var r = t("../../../../scripts/core/events/MessageCenter"), a = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../../scripts/models/vos/RoleBaseInfo"), l = t("../../../../scripts/utils/EvName"), h = t("../../../../scripts/gameconfigs/CFMgr"), u = t("../../../gamescenes3/maputils3/GoodEvilUtil"), d = t("../../../../scripts/gameconfigs/LangMgr"), g = t("../../../../scripts/mgrs/LayerMgr"), m = t("../../../../scripts/mgrs/BundleMgr"), f = cc._decorator, y = f.ccclass, v = f.property, _ = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "goodEvil/goodEvilTask/GoodEvilTaskUI";
e.btnBack = null;
e.btnTip = null;
e.mainNode = null;
e.detailNode = null;
e.lvLabel = null;
e.nextLvLabel = null;
e.progressBar = null;
e.proLabel = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.lvLabel = this.getPathByNode("bg/lv").getComponent(cc.Label);
this.nextLvLabel = this.getPathByNode("bg/nextLv").getComponent(cc.Label);
this.proLabel = this.getPathByNode("bg/pro").getComponent(cc.Label);
this.addButtonListen(this.btnBack, this, this.onClickBack);
this.addButtonListen(this.btnTip, this, this.onClickTip);
this.refresh();
};
e.prototype.onClickTip = function() {
m.default.prefabs.load("goodEvil/goodEvilTask/GoodEvilRuleUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.getComponentInChildren(cc.Label).string = d.getText(6000737);
a.PopUpMgr.addPopUp(o, g.LayerMgr.popUpLayer, a.Modal.Translucent, !0);
});
};
e.prototype.refresh = function() {
var t = u.GoodEvilUtil.getMyPrestigeLv(), e = u.GoodEvilUtil.getMaxPrestigeLv(), o = Math.min(t + 1, e);
this.lvLabel.string = u.GoodEvilUtil.getPrestigeLvDes(t);
this.nextLvLabel.node.active = t < e;
this.nextLvLabel.node.active && (this.nextLvLabel.string = u.GoodEvilUtil.getPrestigeLvDes(o));
var i = p.RoleBaseInfo.goodEvilPrestige, s = h.getItem(o, "ge_popular");
this.progressBar.progress = i / s.popular;
this.proLabel.string = i.toString() + "/" + s.popular.toString();
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(l.EvName.GOOD_EVIL_SHOW_DETAIL, this.showDetail, this);
r.MessageCenter.on(l.EvName.GOOD_EVIL_SHOW_MAIN, this.showMain, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(l.EvName.GOOD_EVIL_SHOW_DETAIL, this.showDetail, this);
r.MessageCenter.off(l.EvName.GOOD_EVIL_SHOW_MAIN, this.showMain, this);
};
e.prototype.showMain = function() {
this.mainNode.active = !0;
this.detailNode.active = !1;
};
e.prototype.showDetail = function(t, e) {
this.mainNode.active = !1;
this.detailNode.active = !0;
this.detailNode.getComponent("GoodEvilDetailNode").refresh(e);
};
e.prototype.onClickBack = function() {
this.mainNode.active ? a.PopUpMgr.removePopUp(this.node) : this.detailNode.active && this.showMain();
};
n([ v(cc.Node) ], e.prototype, "btnBack", void 0);
n([ v(cc.Node) ], e.prototype, "btnTip", void 0);
n([ v(cc.Node) ], e.prototype, "mainNode", void 0);
n([ v(cc.Node) ], e.prototype, "detailNode", void 0);
n([ v(cc.ProgressBar) ], e.prototype, "progressBar", void 0);
return n([ y ], e);
}(c.UIComponent);
o.GoodEvilTaskUI = _;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../gamescenes3/maputils3/GoodEvilUtil": "GoodEvilUtil"
} ],