GoodEvilRecordItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "09e31IZJbRCaIO6mCO2fmDO", "GoodEvilRecordItem");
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
o.GoodEvilRecordItem = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../model3/GoodEvilModel"), c = t("../../../../scripts/core/events/MessageCenter"), p = t("../../../../scripts/utils/EvName"), l = t("../../../../scripts/gameconfigs/LangMgr"), h = cc._decorator, u = h.ccclass, d = h.property, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.btn = null;
e.bg = null;
e.nameLabel = null;
e.time = null;
e.btnSee = null;
e.index = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameLabel = this.getPathByNode("name").getComponent(cc.Label);
this.time = this.getPathByNode("time").getComponent(cc.Label);
this.addButtonListen(this.btn, this, this.onClickBtn);
this.addButtonListen(this.btnSee, this, this.onClickSee);
var e = new Date(this.myData[0]);
this.nameLabel.string = this.myData[1];
this.time.string = e.getFullYear().toString() + l.getText(3609) + (e.getMonth() + 1).toString() + l.getText(3610) + e.getDate().toString() + l.getText(3611);
};
e.prototype.setMyData = function(t, e) {
this.index = t;
this.myData = e;
};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(p.EvName.GOOD_EVIL_SELECT_RECORD, this.onSelect, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(p.EvName.GOOD_EVIL_SELECT_RECORD, this.onSelect, this);
};
e.prototype.onSelect = function(t, e) {
var o = this.index == e;
this.bg.active = o;
this.btnSee.active = o;
};
e.prototype.onClickBtn = function() {
c.MessageCenter.dispatch(p.EvName.GOOD_EVIL_SELECT_RECORD, this.index);
};
e.prototype.onClickSee = function() {
a.GoodEvilModel.getCareerData(this.myData[0]);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
};
n([ d(cc.Node) ], e.prototype, "btn", void 0);
n([ d(cc.Node) ], e.prototype, "bg", void 0);
n([ d(cc.Node) ], e.prototype, "btnSee", void 0);
return n([ u ], e);
}(r.UIComponent);
o.GoodEvilRecordItem = g;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/GoodEvilModel": "GoodEvilModel"
} ],