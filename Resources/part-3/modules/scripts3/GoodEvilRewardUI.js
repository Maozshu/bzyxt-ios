GoodEvilRewardUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a24f8ZmF3RBAKELKKUAMmvB", "GoodEvilRewardUI");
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
o.GoodEvilRewardUI = void 0;
var r = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../../scripts/gui/uicomponents/Alert"), c = t("../../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../../scripts/gameconfigs/LangMgr"), l = t("../../../../scripts/gameconfigs/CFMgr"), h = t("../../../../scripts/models/vos/RoleBaseInfo"), u = cc._decorator, d = u.ccclass, g = u.property, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "goodEvil/goodEvilRank/GoodEvilRewardUI";
e.btnBack = null;
e.btnTip = null;
e.content = null;
e.item = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent(!1);
this.addButtonListen(this.btnBack, this, this.onClickBack);
this.addButtonListen(this.btnTip, this, this.onClickTip);
this.loadItems();
};
e.prototype.onClickBack = function() {
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickTip = function() {
a.default.show(p.getText(6000738));
};
e.prototype.loadItems = function() {
var t = l.getTable("ge_rank_reward");
for (var e in t) if (t[e].camp == h.RoleBaseInfo.goodEvilCamp) {
var o = cc.instantiate(this.item);
o.getComponent("GoodEvilRewardItem").setData(t[e]);
this.content.addChild(o);
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
n([ g(cc.Node) ], e.prototype, "btnBack", void 0);
n([ g(cc.Node) ], e.prototype, "btnTip", void 0);
n([ g(cc.Node) ], e.prototype, "content", void 0);
n([ g(cc.Node) ], e.prototype, "item", void 0);
return n([ d ], e);
}(c.UIComponent);
o.GoodEvilRewardUI = m;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0
} ],