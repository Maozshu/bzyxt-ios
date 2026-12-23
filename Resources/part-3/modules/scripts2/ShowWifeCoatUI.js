ShowWifeCoatUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "074a33SMq5FkKIQu80Hm/Ii", "ShowWifeCoatUI");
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
o.ShowWifeCoatUI = void 0;
var a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/mgrs/BundleMgr"), p = t("../../../scripts/models/WifeUpdateModel"), h = t("../../../scripts/gui/uicomponents/UIComponent"), d = t("../../../scripts/core/ui/mgrs/PopUpMgr"), u = t("../../../scripts/mgrs/LayerMgr"), g = t("../../../scripts/utils/LayerMask"), f = t("../../../scripts/utils/MadUtilsTS"), m = cc._decorator, v = m.ccclass, y = (m.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "shopUI/ShowWifeCoatUI";
e.title = null;
e.openBtn = null;
e.openTxt = null;
e.descTxt = null;
e.wifeSp = null;
e.holdBtn = null;
e.sv = null;
e.container = null;
e.stopArr = [];
e.wifeControl = null;
e.itemRender = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.title = this.getPathByNode("title").getComponent(cc.Label);
this.openBtn = this.getPathByNode("title/openWifeW");
this.openTxt = this.getPathByNode("title/openWifeW/Background/Label").getComponent(cc.Label);
this.descTxt = this.getPathByNode("frame1/label").getComponent(cc.Label);
this.wifeSp = this.getPathByNode("frame1/sprite4").getComponent(cc.Sprite);
this.holdBtn = this.getPathByNode("frame1/button2");
this.sv = this.getPathByNode("frame2/sv").getComponent(cc.ScrollView);
this.container = this.getPathByNode("frame2/sv/view/content");
this.openTxt.string = c.getText("3942");
this.title.string = c.getText("3943");
this.descTxt.string = "";
this.itemRender = this.getPathByNode("FashionShopOptionUI");
p.WifeUpdateModel.setCurFashion(0);
};
e.prototype.start = function() {
this.addButtonListen(this.openBtn, this, this.onClickRoleCoat);
this.addButtonListen(this.holdBtn, this, this.onClickHold);
};
e.prototype.setData = function(t, e) {
var o = this;
void 0 === e && (e = 0);
this.stopArr = t;
this.title.node.active = 1 == e;
this.container.removeAllChildren();
l.default.prefabs.load("home/WifeRoleUI", cc.Prefab, function(t, e) {
var i = cc.instantiate(e);
f.MadUtilsTS.changeLayerFor(i, g.LayerMask.default);
o.wifeControl = i.addComponent("WifeRoleUI");
o.wifeSp.node.addChild(i);
if (o.stopArr.length) {
var s = null;
for (var n in o.stopArr) {
var r = o.stopArr[n];
(s = cc.instantiate(o.itemRender)).active = !0;
s.name = String(r[0]);
o.container.addChild(s);
s.addComponent("WifeCoatCellRender").setData(r);
}
if (s) {
var a = s.width, c = o.container.getComponent(cc.Layout), l = c.spacingX, p = (o.container.width % (a + l) + l) / 2;
c.paddingLeft = p;
c.paddingRight = p;
}
o.sv.scrollToTop();
}
});
};
e.prototype.onWearFashionCallBack = function(t) {
if (t.isChecked) {
var e = +t.node.name, o = a.getItem(e, "partnerfashion");
this.descTxt.string = c.getText(o.explain);
p.WifeUpdateModel.setCurFashion(e);
this.wifeControl.showWifeCoat(e);
p.WifeUpdateModel.showDialog(e);
} else {
this.descTxt.string = "";
p.WifeUpdateModel.setCurFashion(0);
this.wifeControl.showWifeCoat(0);
}
};
e.prototype.onClickRoleCoat = function() {
d.PopUpMgr.removePopUp(this.node.parent.parent.parent);
var t = new Promise(function(t) {
l.default.prefabs.load("shopUI/FashionShopUI", cc.Prefab, function(e, o) {
t(o);
});
}), e = new Promise(function(t) {
l.default.prefabs.load("comUI/ShopBgUI", cc.Prefab, function(e, o) {
t(o);
});
});
Promise.all([ t, e ]).then(function(t) {
var e = r(t, 2), o = (e[0], e[1]), i = cc.instantiate(o);
d.PopUpMgr.addPopUp(i, u.LayerMgr.popUpLayer);
i.addComponent("FashionShopMainUI").showFashionShop();
});
};
e.prototype.onClickHold = function() {
p.WifeUpdateModel.reqWearFashion();
};
return n([ v ], e);
}(h.UIComponent));
o.ShowWifeCoatUI = y;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/WifeUpdateModel": void 0,
"../../../scripts/utils/LayerMask": void 0,
"../../../scripts/utils/MadUtilsTS": void 0
} ],