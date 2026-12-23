TreasureInfoShowUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f80489AnLhArYXqqPEKE7s/", "TreasureInfoShowUI");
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
o.TreasureInfoShowUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../../scripts/gameconfigs/CFMgr"), l = t("../../../../scripts/models/vos/RoleBaseInfo"), h = t("../../../../scripts/models/HalloweenModel"), u = t("../../../../scripts/models/ColorVerModel"), d = cc._decorator, g = d.ccclass, m = d.property, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.indexId = 0;
e.desTxt = null;
e.sp = null;
e.selectBtn = null;
e.exitBtn = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
var e = this.data.strKey, o = this.data.index;
this.indexId = parseInt(o);
var i = p.getConstByID("155");
this.desTxt.string = a.getText(3799).replace(/\[1\]/, l.RoleBaseInfo.getItemNum(i));
this.addButtonListen(this.selectBtn, this, this.onSelectCallback, 1);
this.addButtonListen(this.exitBtn, this, this.onSelectCallback, 2);
var s = 0 == u.ColorVerModel.colorState ? "active" : "active_black";
this.setSpriteFrame(this.sp, "treasurybox/" + e, !0, null, cc.assetManager.getBundle(s));
};
e.prototype.onSelectCallback = function(t) {
var e = t.node.tag1;
c.PopUpMgr.removePopUp(this.node);
1 == e && h.HalloweenModel.reqGetTreasureReward(this.indexId);
};
n([ m(cc.Label) ], e.prototype, "desTxt", void 0);
n([ m(cc.Node) ], e.prototype, "sp", void 0);
n([ m(cc.Node) ], e.prototype, "selectBtn", void 0);
n([ m(cc.Node) ], e.prototype, "exitBtn", void 0);
return n([ g ], e);
}(r.UIComponent);
o.TreasureInfoShowUI = f;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/ColorVerModel": void 0,
"../../../../scripts/models/HalloweenModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0
} ],