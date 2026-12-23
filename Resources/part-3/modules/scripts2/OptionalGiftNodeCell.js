OptionalGiftNodeCell: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "4607dIB48dNLJs0ya9ccKh3", "OptionalGiftNodeCell");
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
o.OptionalGiftNodeCell = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/core/events/MessageCenter"), p = t("../../../scripts/utils/EvName"), h = cc._decorator, d = h.ccclass, u = h.property, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nameLabel = null;
e.toggle = null;
e.itemID = -1;
e.itemNUM = -1;
return e;
}
e.prototype.setData = function(t, e, o, i, s) {
this.itemID = t;
this.itemNUM = e;
this.toggle.isChecked = !1;
if (s[o].hasOwnProperty("choose" + i)) for (var n = s[o]["choose" + i], c = 0; c < n.length; c++) if (n[c][0] == t) {
this.toggle.isChecked = !0;
l.MessageCenter.dispatch(p.EvName.SELECT_GIFT_ID, [ this.itemID, this.itemNUM ]);
}
var h = a.getItem(t, "item");
this.nameLabel.string = r.getText(h.Name);
};
e.prototype.onToggled = function() {
var t = [];
t[0] = this.itemID;
t[1] = this.itemNUM;
l.MessageCenter.dispatch(p.EvName.SELECT_GIFT_ID, t);
};
e.prototype.refreshNode = function(t) {
this.itemID == t[0] && this.itemNUM == t[1] || (this.toggle.isChecked = !1);
};
n([ u(cc.Label) ], e.prototype, "nameLabel", void 0);
n([ u(cc.Toggle) ], e.prototype, "toggle", void 0);
return n([ d ], e);
}(c.UIComponent);
o.OptionalGiftNodeCell = g;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/utils/EvName": void 0
} ],