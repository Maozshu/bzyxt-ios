RogueCastTreasureItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e05f87DLZNB773hR/bfpUu0", "RogueCastTreasureItem");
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
o.RogueCastTreasureItem = void 0;
var r = t("../../../../scripts/gameconfigs/CFMgr"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/core/events/MessageCenter"), p = t("../../../../scripts/utils/EvName"), l = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../reward/RogueTreasureReward"), u = cc._decorator, d = u.ccclass, g = (u.property, 
function(t) {
s(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
};
e.prototype.onClick = function() {
if (this.select.active) {
var t = r.getItem(this.data[1], "rogue_item");
c.MessageCenter.dispatch(p.EvName.ROGUE_SELECT_CAST, {
storeId: this.data[0],
picPath: "ui/rogue/item" + t.rare,
name: a.getText(t.name),
des: a.getText(t.description)
});
l.PopUpMgr.removePopUp(this.data[2]);
} else c.MessageCenter.dispatch(p.EvName.ROGUE_SELECT_REWARD, this.data[0]);
};
return n([ d ], e);
}(h.RogueTreasureReward));
o.RogueCastTreasureItem = g;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/utils/EvName": void 0,
"../reward/RogueTreasureReward": "RogueTreasureReward"
} ],