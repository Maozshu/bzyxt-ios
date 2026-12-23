SelectHorseButton: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ed076oN0gJPbKyCHoQSbi2q", "SelectHorseButton");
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
}, r = this && this.__read || function(t, e) {
var o = "function" == typeof Symbol && t[Symbol.iterator];
if (!o) return t;
var i, s, n = o.call(t), r = [];
try {
for (;(void 0 === e || e-- > 0) && !(i = n.next()).done; ) r.push(i.value);
} catch (t) {
s = {
error: t
};
} finally {
try {
i && !i.done && (o = n.return) && o.call(n);
} finally {
if (s) throw s.error;
}
}
return r;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.SelectHorseButton = void 0;
var a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/mgrs/BundleMgr"), l = t("../../../scripts/mgrs/LayerMgr"), p = t("../../../scripts/gui/uicomponents/UIComponent"), h = t("../../../scripts/models/RoleOtherInfo"), d = t("../../../scripts/gameconfigs/CFMgr"), u = cc._decorator, g = u.ccclass, f = (u.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "transport/SelectHorseButton";
e.btn1 = null;
e.btn2 = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.btn1 = this.getPathByNode("Bg/Button_0");
this.btn2 = this.getPathByNode("Bg/Button_1");
this.addButtonListen(this.btn1, this, this.onClickBtn, 0);
this.addButtonListen(this.btn2, this, this.onClickBtn, 1);
};
e.prototype.onClickBtn = function(t) {
var e = t.node.tag1;
a.PopUpMgr.removePopUp(this.node);
if (0 == e) c.default.prefabs.load("transport/BuyHorseUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
a.PopUpMgr.addPopUp(o, l.LayerMgr.popUpLayer, 1, !0);
}); else {
a.PopUpMgr.removePopUp(this.node);
var o = [], i = h.RoleOtherInfo.mountObj;
for (var s in i) if ("e" != s && parseInt(s) > 0) {
var n = d.getItem(s, "mount");
o.push(s);
if (0 != n.replace) for (var p = 0; p < o.length; p++) o[p] == n.replace && o.splice(p, 1);
}
var u = new Promise(function(t) {
c.default.prefabs.load("home/stable", cc.Prefab, function(e, o) {
t(o);
});
}), g = new Promise(function(t) {
c.default.prefabs.load("comUI/ShopBgUI", cc.Prefab, function(e, o) {
t(o);
});
});
Promise.all([ u, g ]).then(function(t) {
var e = r(t, 2), i = (e[0], e[1]), s = cc.instantiate(i);
a.PopUpMgr.addPopUp(s, l.LayerMgr.popUpLayer);
s.addComponent("DriverShopBg").setData(o, 1);
});
}
};
return n([ g ], e);
}(p.UIComponent));
o.SelectHorseButton = f;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/RoleOtherInfo": void 0
} ],