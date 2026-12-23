InnOrderSelect: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "0b2adMSfUlEObGZJvS/mlC+", "InnOrderSelect");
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
o.InnOrderSelect = void 0;
var r = t("../../../../scripts/models/InnManageModel"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/gameconfigs/CFMgr"), l = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../../scripts/core/events/MessageCenter"), d = t("../../../../scripts/utils/EvName"), u = cc._decorator, g = u.ccclass, f = (u.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.content = null;
e.itemTemplate = null;
e.prefabName = "homeSim/InnManage/InnOrderSelect";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.content = this.getPathByNode("bg/scrollview/view/content");
this.itemTemplate = this.getPathByNode("bg/itemcell");
var e = r.InnManageModel.dishBag, o = this.getPathByNode("bg/close");
this.addButtonListen(o, this, this.onBackBtn);
for (var i in e) if (!(e[i] <= 0)) {
for (var s = !1, n = 0; n < this.data.length; n++) this.data[n] == i && (s = !0);
if (!s) {
var a = cc.instantiate(this.itemTemplate);
a.active = !0;
this.content.addChild(a);
var p = c.getItem(i, "dishconfig"), h = a.getChildByName("dishIcon");
h.getComponent(cc.Sprite).spriteFrame = r.InnManageModel.getPlistImg(p.picture);
h.getChildByName("name").getComponent(cc.Label).string = l.getText(p.name);
a.getChildByName("price").getComponent(cc.Label).string = p.price;
a.getChildByName("num").getComponent(cc.Label).string = String(e[i]);
this.addButtonListen(a.getChildByName("selectBtn"), this, this.onSelectBtn, i);
}
}
};
e.prototype.onBackBtn = function() {
p.PopUpMgr.removePopUp(this.node);
};
e.prototype.onSelectBtn = function(t) {
var e = t.node.tag1;
h.MessageCenter.dispatch(d.EvName.INN_SELECT_ORDER, e);
p.PopUpMgr.removePopUp(this.node);
};
return n([ g ], e);
}(a.UIComponent));
o.InnOrderSelect = f;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/InnManageModel": void 0,
"../../../../scripts/utils/EvName": void 0
} ],