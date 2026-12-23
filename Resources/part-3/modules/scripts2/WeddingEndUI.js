WeddingEndUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "578e1FHfBVADbwIDTVvCWEH", "WeddingEndUI");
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
o.WeddingEndUI = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/models/MarryModel"), l = t("../../../scripts/models/GuestModel"), p = t("../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../scripts/mgrs/BundleMgr"), d = t("../../../scripts/mgrs/LayerMgr"), u = cc._decorator, g = u.ccclass, f = u.property, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.desLabel = null;
e.picNode = [];
e.maxNum = 4;
e.curIndex = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
};
e.prototype.start = function() {
1 == c.MarryModel.weddingType ? this.maxNum = 4 : this.maxNum = 3;
this.desLabel.string = r.getText(1101);
this.setSeatNpc();
};
e.prototype.onNextCallBack = function() {
this.curIndex++;
if (this.curIndex < this.maxNum) this.setSeatNpc(); else {
p.PopUpMgr.removePopUp(this.node);
this.enterMarryDialog();
}
};
e.prototype.enterMarryDialog = function() {
h.default.prefabs.load("marrySystem/hunli", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
p.PopUpMgr.addPopUp(o, d.LayerMgr.popUpLayer);
});
};
e.prototype.setSeatNpc = function() {
var t = {
1: 0,
2: 1,
3: 2,
4: 3,
5: 4,
6: 5,
7: 0,
8: 1,
9: 2,
10: 3,
11: 5,
12: 4,
13: 0,
14: 1,
15: 2,
16: 3,
17: 5,
18: 4,
19: 0,
20: 1,
21: 2,
22: 3,
23: 5,
24: 4
}, e = 1;
0 == this.curIndex ? e = 1 : 1 == this.curIndex ? e = 7 : 2 == this.curIndex ? e = 13 : 3 == this.curIndex && (e = 19);
for (var o = "", i = [], s = e; s <= e + 5; s++) if (l.GuestModel.guestAllObj.hasOwnProperty(s)) {
o = o + r.getText(l.GuestModel.guestAllObj[s].speak) + "\n";
i.push(l.GuestModel.guestAllObj[s]);
}
this.hideSeatPic();
for (var n = 0; n < i.length; n++) {
var a = "m" + i[n].modelid, c = t[i[n].seatid];
this.setSpriteFrame(this.picNode[c], "ui/marry/" + a);
}
this.desLabel.string = o;
};
e.prototype.hideSeatPic = function() {
for (var t = 0; t < 6; t++) this.picNode[t].active = !1;
};
n([ f(cc.Label) ], e.prototype, "desLabel", void 0);
n([ f(cc.Node) ], e.prototype, "picNode", void 0);
return n([ g ], e);
}(a.UIComponent);
o.WeddingEndUI = m;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/GuestModel": void 0,
"../../../scripts/models/MarryModel": void 0
} ],