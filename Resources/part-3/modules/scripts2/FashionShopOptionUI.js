FashionShopOptionUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8f2c0D2GHVLy6fLRvu/PX8m", "FashionShopOptionUI");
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
o.FashionShopOptionUI = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/core/events/MessageCenter"), c = t("../../../scripts/models/vos/RoleBaseInfo"), l = t("../../../scripts/utils/EvName"), p = t("../../../scripts/gui/uicomponents/ScrollNItem"), h = cc._decorator.ccclass, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.chmark = null;
e.sp = null;
e.title = null;
e.sp1 = null;
e.sp2 = null;
e.goldNum = null;
e.state = !1;
e.tag1 = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.sp = this.getPathByNode("Sprite");
this.sp.active = !0;
this.chmark = this.getPathByNode("checkmark");
this.chmark.active = !1;
this.sp1 = this.getPathByNode("sprite1");
this.sp1.active = !1;
this.sp2 = this.getPathByNode("sprite2");
this.sp2.active = !1;
this.title = this.getPathByNode("label");
this.goldNum = this.getPathByNode("label2");
this.addButtonListen(this.node, this, this.onClickSelf);
};
e.prototype.setData = function(t, e) {
this.data = t;
this.tag1 = e;
};
e.prototype.start = function() {
this.onRefresh(this.data);
};
e.prototype.onRefresh = function(t) {
var e = this, o = t.icon + "_" + c.RoleBaseInfo.sexId;
this.sp2.active = !0;
var i = "coatIcon/icon_toushi";
9 == t.EquipType && (i = "coatIcon/icon_yifu");
cc.assetManager.getBundle("fashion").load(i, cc.SpriteAtlas, function(t, i) {
i.getSpriteFrame(o) && (e.sp2.getComponent(cc.Sprite).spriteFrame = i.getSpriteFrame(o));
});
this.goldNum.active = this.sp1.active = !t.haved;
this.title.active = !0;
this.title.getComponent(cc.Label).string = r.getText(t.Name);
this.goldNum.getComponent(cc.Label).string = t.price;
this.chmark.active = t.isChecked;
};
e.prototype.onClickSelf = function() {
this.data.target = this;
this.data.tag1 = this.tag1;
a.MessageCenter.dispatch(l.EvName.SELECT_ITEM_EVENT, this.data);
};
return n([ h ], e);
}(p.ScrollNItem);
o.FashionShopOptionUI = d;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/ScrollNItem": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],