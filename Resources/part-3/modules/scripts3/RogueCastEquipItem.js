RogueCastEquipItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "2f340A2WdBGsYZd5rzgYYqP", "RogueCastEquipItem");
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
o.RogueCastEquipItem = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../scripts/core/events/MessageCenter"), l = t("../../../../scripts/utils/EvName"), h = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), u = t("../../../../scripts/utils/MadUtilsTS"), d = cc._decorator, g = d.ccclass, m = d.property, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.bg = null;
e.select = null;
e.nameLabel = null;
e.skillType = null;
e.des = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameLabel = this.getPathByNode("titleBg/name").getComponent(cc.Label);
this.des = this.getPathByNode("des").getComponent(cc.Label);
this.addButtonListen(this.bg, this, this.onClick);
var e = a.getItem(this.data[1], "item");
this.nameLabel.string = c.getText(e.Name);
this.setSpriteFrame(this.skillType, "ui/rogue/skill" + u.MadUtilsTS.weaponT2SkillT(e.WeaponType).toString());
this.des.string = c.getText(e.Description);
};
e.prototype.addEventListeners = function() {
p.MessageCenter.on(l.EvName.ROGUE_SELECT_REWARD, this.onSelect, this);
};
e.prototype.removeEventListeners = function() {
p.MessageCenter.off(l.EvName.ROGUE_SELECT_REWARD, this.onSelect, this);
};
e.prototype.onClick = function() {
if (this.select.active) {
var t = a.getItem(this.data[1], "item");
p.MessageCenter.dispatch(l.EvName.ROGUE_SELECT_CAST, {
storeId: this.data[0],
picPath: "ui/rogue/skill" + u.MadUtilsTS.weaponT2SkillT(t.WeaponType).toString(),
name: c.getText(t.Name),
des: c.getText(t.Description)
});
h.PopUpMgr.removePopUp(this.data[2]);
} else p.MessageCenter.dispatch(l.EvName.ROGUE_SELECT_REWARD, this.data[0]);
};
e.prototype.onSelect = function(t, e) {
this.select.active = this.data[0] == e;
};
n([ m(cc.Node) ], e.prototype, "bg", void 0);
n([ m(cc.Node) ], e.prototype, "select", void 0);
n([ m(cc.Node) ], e.prototype, "skillType", void 0);
return n([ g ], e);
}(r.UIComponent);
o.RogueCastEquipItem = f;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../../scripts/utils/MadUtilsTS": void 0
} ],