NewOptionalGiftNodeCell: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "52ca4zS/y9E4o3xsVJrbots", "NewOptionalGiftNodeCell");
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
o.NewOptionalGiftNodeCell = void 0;
var r = t("../../../../scripts/gameconfigs/LangMgr"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../../scripts/core/events/MessageCenter"), l = t("../../../../scripts/utils/EvName"), h = cc._decorator, u = h.ccclass, d = h.property, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nameLabel = null;
e.toggle = null;
e.itemID = -1;
e.itemNUM = -1;
e.configid = 0;
e.index = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameLabel = this.getPathByNode("Label").getComponent(cc.Label);
};
e.prototype.start = function() {
this.toggle.isChecked = !1;
if (this.data[this.configid].hasOwnProperty("choose" + this.index)) for (var t = this.data[this.configid]["choose" + this.index], e = 0; e < t.length; e++) t[e][0] == this.itemID && (this.toggle.isChecked = !0);
var o = a.getItem(this.itemID, "item");
this.nameLabel.string = r.getText(o.Name);
};
e.prototype.setData = function(t, e, o, i, s) {
this.itemID = t;
this.itemNUM = e;
this.configid = o;
this.index = i;
this.data = s;
};
e.prototype.onToggled = function() {
var t = [];
t[0] = this.itemID;
t[1] = this.itemNUM;
p.MessageCenter.dispatch(l.EvName.SELECT_GIFT_ID, t);
};
e.prototype.refreshNode = function(t) {
this.itemID == t[0] && this.itemNUM == t[1] || (this.toggle.isChecked = !1);
};
n([ d(cc.Label) ], e.prototype, "nameLabel", void 0);
n([ d(cc.Toggle) ], e.prototype, "toggle", void 0);
return n([ u ], e);
}(c.UIComponent);
o.NewOptionalGiftNodeCell = g;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/utils/EvName": void 0
} ],