StoryEndingSelectIDUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8d587ydP75PH5GrWUIwcXjx", "StoryEndingSelectIDUI");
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
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/gameconfigs/CFMgr"), l = t("../../../scripts/models/MarryModel"), p = t("../../../scripts/utils/EvName"), h = t("../../../scripts/gui/uicomponents/UIComponent"), d = t("./ReincarnatMgr"), u = cc._decorator, g = u.ccclass, f = u.property, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.content = null;
e.itemTemplate = null;
e.mould = null;
e.items = [];
e.selectIndex = 0;
e.selectNode = null;
e.dataAy = [];
e.prefabName = "ChooseBirthPlace";
return e;
}
e.prototype.start = function() {
if (0 == this.data) this.checkOriginsWithNoEnding(); else {
var t = c.getCfItem(this.data, "StoryEnding");
this.checkSexData(t.originid);
}
if (this.dataAy.length > 3) for (var e = Math.ceil(this.dataAy.length / 2), o = 0; o < e; o++) {
for (var i = cc.instantiate(this.mould), s = 0; s < 2 && !(2 * o + s >= this.dataAy.length); s++) {
var n = 2 * o + s, r = this.getItem(n, this.dataAy[n]);
r.y = 0;
(a = r.getComponent(cc.Widget)).isAbsoluteHorizontalCenter = !1;
a.horizontalCenter = .5 * s - .25;
i.addChild(r);
0 == n && (this.selectNode = r);
}
this.content.addChild(i);
} else for (o = 0; o < this.dataAy.length; o++) {
var a, l = this.getItem(o, this.dataAy[o]);
this.content.addChild(l);
(a = l.getComponent(cc.Widget)).isAbsoluteHorizontalCenter = !1;
a.horizontalCenter = 0;
}
};
e.prototype.getItem = function(t, e) {
var o = cc.instantiate(this.itemTemplate);
o.active = !0;
o.getComponent("StoryEndingSelectRender").setData(t, e);
this.items.push(o);
return o;
};
e.prototype.checkOriginsWithNoEnding = function() {
var t = c.getTable("Origin");
for (var e in t) {
var o = t[e];
o.id > 1 && d.ReincarnatMgr.judgeIsOrID(o.requirements, o.sex) && this.dataAy.push(Number(e));
}
};
e.prototype.checkSexData = function(t) {
for (var e = l.MarryModel.childData.sex, o = 0; o < t.length; o++) {
var i = c.getCfItem(t[o], "Origin");
e != i.sex && 3 != i.sex || this.dataAy.push(t[o]);
}
};
e.prototype.onSelectCallBack = function(t, e) {
this.selectIndex = Number(e);
for (var o = 0; o < this.items.length; o++) {
var i = this.items[o].getComponent(cc.Toggle);
this.selectIndex == o ? i.isChecked = !0 : i.isChecked = !1;
}
};
e.prototype.onTapCallBack = function() {
if (this.selectIndex >= 0) {
d.ReincarnatMgr.enterDialogEndShow(this.dataAy[this.selectIndex]);
a.PopUpMgr.removePopUp(this.node);
}
};
e.prototype.onCloseCallBack = function() {
a.PopUpMgr.removePopUp(this.node);
r.MessageCenter.dispatch(p.EvName.HIDE_ROLE_EVENT, !1);
};
e.prototype.setData = function(t) {
this.data = t;
};
n([ f(cc.Node) ], e.prototype, "content", void 0);
n([ f(cc.Node) ], e.prototype, "itemTemplate", void 0);
n([ f(cc.Node) ], e.prototype, "mould", void 0);
return n([ g ], e);
}(h.UIComponent);
o.default = m;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/MarryModel": void 0,
"../../../scripts/utils/EvName": void 0,
"./ReincarnatMgr": "ReincarnatMgr"
} ],