TransportUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "122f51H92NNnpv7USjCmKTx", "TransportUI");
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
o.TransportUI = void 0;
var a = t("../../../scripts/mgrs/GSceneMgr"), c = t("../../../scripts/models/MarryHouseModel"), l = t("../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../scripts/models/vos/RoleBaseInfo"), h = t("../../../scripts/gui/uicomponents/UIComponent"), d = t("../../../scripts/gameconfigs/CFMgr"), u = t("../../../scripts/gameconfigs/LangMgr"), g = t("../../../scripts/mgrs/BundleMgr"), f = t("../../../scripts/models/RoleOtherInfo"), m = t("../../../scripts/mgrs/LayerMgr"), v = cc._decorator, y = v.ccclass, I = v.property, b = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.content = null;
e.titleLabel = null;
e.itemTemplate = null;
e.mapArray = [];
e.sceneId = null;
e.prefabName = "transport/TransportUI";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.itemTemplate.removeFromParent(!1);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.itemTemplate.destroy();
};
e.prototype.start = function() {
this.sceneId = a.GSceneMgr.curSceneID;
var t = d.getTable("transfer");
for (var e in t) this.sceneId != parseInt(t[e].map) && this.mapArray.push(t[e]);
var o = c.MarryHouseModel.getCurHouseId();
if (o > 0 && this.sceneId != o) {
var i = d.getBuildHouseRealMap(o), s = {
name: i.name,
post: i.post,
map: o
};
this.mapArray.push(s);
}
this.content.removeAllChildren();
for (var n = 0; n < Math.ceil(this.mapArray.length / 2); n++) {
var r = cc.instantiate(this.itemTemplate);
this.content.addChild(r);
var l = r.getChildByName("Button_L");
cc.find("Background/Label", l).getComponent(cc.Label).string = u.getText(this.mapArray[2 * n].name);
l.getComponent(cc.Button).clickEvents[0].customEventData = String(2 * n);
var p = r.getChildByName("Button_R");
if (2 * (n + 1) <= this.mapArray.length) {
cc.find("Background/Label", p).getComponent(cc.Label).string = u.getText(this.mapArray[2 * n + 1].name);
p.getComponent(cc.Button).clickEvents[0].customEventData = String(2 * n + 1);
} else p.active = !1;
}
};
e.prototype.onChooseMap = function(t, e) {
l.PopUpMgr.removePopUp(this.node);
p.RoleBaseInfo.transterFlag = !0;
var o = this.mapArray[parseInt(e)];
a.GSceneMgr.go2Scene(o.map, cc.v3(o.post[0], o.post[1]));
};
e.prototype.onRiderBtn = function() {
l.PopUpMgr.removePopUp(this.node);
var t = [], e = f.RoleOtherInfo.mountObj;
for (var o in e) if ("e" != o && parseInt(o) > 0) {
var i = d.getItem(o, "mount");
t.push(o);
if (0 != i.replace) for (var s = 0; s < t.length; s++) t[s] == i.replace && t.splice(s, 1);
}
var n = new Promise(function(t) {
g.default.prefabs.load("home/stable", cc.Prefab, function(e, o) {
t(o);
});
}), a = new Promise(function(t) {
g.default.prefabs.load("comUI/ShopBgUI", cc.Prefab, function(e, o) {
t(o);
});
});
Promise.all([ n, a ]).then(function(e) {
var o = r(e, 2), i = (o[0], o[1]), s = cc.instantiate(i);
l.PopUpMgr.addPopUp(s, m.LayerMgr.popUpLayer);
s.addComponent("DriverShopBg").setData(t, 1);
});
};
e.prototype.onBackBtn = function() {
l.PopUpMgr.removePopUp(this.node);
};
e.prototype.setTitle = function(t) {
this.titleLabel.string = t;
};
n([ I(cc.Node) ], e.prototype, "content", void 0);
n([ I(cc.Label) ], e.prototype, "titleLabel", void 0);
n([ I(cc.Node) ], e.prototype, "itemTemplate", void 0);
return n([ y ], e);
}(h.UIComponent);
o.TransportUI = b;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/MarryHouseModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0
} ],