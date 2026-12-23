WifeCoatCellRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "7d65393ExtK75PqGrHqWpQU", "WifeCoatCellRender");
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
o.WifeCoatCellRender = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/mgrs/BundleMgr"), c = t("../../../scripts/models/MarryModel"), l = t("../../../scripts/models/vos/RoleBaseInfo"), p = t("../../../scripts/utils/EvName"), h = t("../../../scripts/gui/uicomponents/UIComponent"), d = t("../../../scripts/gameconfigs/LangMgr"), u = t("../../../scripts/core/events/MessageCenter"), g = cc._decorator.ccclass, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "shopUI/FashionShopOptionUI";
e.title = null;
e.sp = null;
e.obj = {};
e.moneyIcon = null;
e.moneyText = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.sp = this.getPathByNode("sprite2").getComponent(cc.Sprite);
this.title = this.getPathByNode("label").getComponent(cc.Label);
this.moneyText = this.getPathByNode("label2");
this.moneyIcon = this.getPathByNode("sprite");
this.moneyText.active = !1;
this.moneyIcon.active = !1;
this.node.on("click", this.onClickSelf, this);
};
e.prototype.setData = function(t) {
var e = this;
this.obj = t;
var o = l.RoleBaseInfo.sexId > 0 ? 0 : 1, i = "ui/partnerfashion/partnerfashion_" + this.obj[0], s = "p_" + this.obj[0] + "_" + o;
a.default.commonRes.load(i, cc.SpriteAtlas, function(t, o) {
t ? cc.log("Can't find " + i) : e.sp.spriteFrame = o.getSpriteFrame(s);
});
var n = c.MarryModel.wifeUpdateData;
this.obj[0] == n.eid && (this.node.getComponent(cc.Toggle).isChecked = !0);
var p = r.getItem(this.obj[0], "partnerfashion");
this.title.string = d.getText(p.name);
if (c.MarryModel.wifeUpdateData.fasion) {
var h = c.MarryModel.wifeUpdateData.fasion[t[0]];
this.moneyText.active = this.moneyIcon.active = !h;
}
this.onUpdateWifeFashionEvent();
t[1] && (this.moneyText.getComponent(cc.Label).string = t[1][1]);
};
e.prototype.onClickSelf = function(t) {
var e, o;
t.isChecked || null === (o = null === (e = this.node.parent) || void 0 === e ? void 0 : e.getComponent(cc.ToggleContainer)) || void 0 === o || o.checkEvents[0].emit([ t ]);
};
e.prototype.onUpdateWifeFashionEvent = function() {
if (c.MarryModel.wifeUpdateData.fasion) {
var t = c.MarryModel.wifeUpdateData.fasion[this.obj[0]];
this.moneyText.active = this.moneyIcon.active = !t;
}
};
e.prototype.addEventListeners = function() {
u.MessageCenter.on(p.EvName.UPDATE_WIFE_FASHION_EVENT, this.onUpdateWifeFashionEvent, this);
};
e.prototype.removeEventListeners = function() {
u.MessageCenter.off(p.EvName.UPDATE_WIFE_FASHION_EVENT, this.onUpdateWifeFashionEvent, this);
};
return n([ g ], e);
}(h.UIComponent);
o.WifeCoatCellRender = f;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/models/MarryModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],