SvrListView: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "96fa8ssHn5LaIWZRV9IOGtJ", "SvrListView");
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
o.SvrListView = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/mgrs/BundleMgr"), l = t("../../../scripts/models/ServerListModel"), p = t("../../../scripts/core/events/MessageCenter"), h = t("../../../scripts/utils/EvName"), d = t("../../../scripts/mgrs/LoginMgr"), u = t("../../../scripts/gui/uicomponents/UIComponent"), g = cc._decorator, f = g.ccclass, m = g.property, v = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.recentSvrItems = [];
e.content = null;
e.i = 0;
e.serverDic = null;
e.serverList = null;
e.recentList = null;
return e;
}
e.prototype.onClose = function() {
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.onDestroy = function() {
c.default.prefabs.release("SvrListView", cc.Prefab);
};
e.prototype.start = function() {
this.node.getChildByName("UINode").getComponent(cc.Widget).top = d.LoginMgr.checkMiniGame() || d.LoginMgr.checkMiniH5() ? 120 : 0;
for (var t = 0; t < this.recentSvrItems.length; ++t) this.recentSvrItems[t].active = !1;
var e = l.sListModel;
this.serverDic = e.svrDic;
this.serverList = e.list;
this.recentList = e.recent;
try {
this.content.height = 100 * (Math.floor(this.serverList.length / 2) + 1);
if (this.recentList && this.recentList.length > 0) {
var o = 0;
for (t = this.recentList.length - 1; t >= 0 && o < 2; --t) {
var i = this.serverDic[this.recentList[t]];
if (i) {
var s = this.recentSvrItems[o];
s.active = !0;
var n = s.getComponent("SvrItem");
n.id = i[0];
var r = this.getSvrLabel(i);
n.setLabel(r);
}
++o;
}
}
} catch (t) {
console.log(t);
}
};
e.prototype.getSvrLabel = function(t) {
var e = t[5];
e += "(";
switch (parseInt(t[4])) {
case 1:
e += r.getText(1032);
break;

case 2:
e += r.getText(1029);
break;

case 3:
e += r.getText(1030);
break;

case 4:
e += r.getText(1031);
break;

case 5:
e += r.getText(1033);
}
e += ")";
return t[6] + "." + e;
};
e.prototype.update = function() {
if (this.serverList && this.i < this.serverList.length) {
var t = this.serverList[this.i], e = Math.floor(this.i / 2), o = this.i % 2, i = cc.instantiate(this.recentSvrItems[o]);
i.active = !0;
i.setPosition(i.position.x, 100 * -e - .5 * i.height);
var s = i.getComponent("SvrItem");
s.id = t[0];
s.setLabel(this.getSvrLabel(t));
this.content.addChild(i);
this.content.height = 100 * e + i.height;
++this.i;
}
};
e.prototype.onSvrSelect = function(t) {
var e = t.currentTarget.getComponent("SvrItem").id;
p.MessageCenter.dispatch(h.EvName.ON_SERVER_SELECT, l.sListModel.svrDic[e]);
a.PopUpMgr.removePopUp(this.node);
};
n([ m([ cc.Node ]) ], e.prototype, "recentSvrItems", void 0);
n([ m(cc.Node) ], e.prototype, "content", void 0);
return n([ f ], e);
}(u.UIComponent);
o.SvrListView = v;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LoginMgr": void 0,
"../../../scripts/models/ServerListModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],