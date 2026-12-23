MainMenuMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f5ebcyJFRtOqKbRtUD844nu", "MainMenuMgr");
var i, n = this && this.__extends || (i = function(t, e) {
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
}), r = this && this.__decorate || function(t, e, o, i) {
var n, r = arguments.length, a = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, o, i); else for (var s = t.length - 1; s >= 0; s--) (n = t[s]) && (a = (r < 3 ? n(a) : r > 3 ? n(e, o, a) : n(e, o)) || a);
return r > 3 && a && Object.defineProperty(e, o, a), a;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.MainMenuMgr = void 0;
var a = t("../../core/events/MessageCenter"), s = t("../../mgrs/BundleMgr"), l = t("../../mgrs/GSceneMgr"), c = t("../../models/SchoolModel"), p = t("../../models/SchoolSquareModel"), h = t("../../utils/EvName"), u = t("../GSceneMap"), f = cc._decorator, d = f.ccclass, g = f.property, m = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e._homeMain = null;
e.hourID = 0;
e.gScene = null;
e.menuLayer = null;
e._startP = null;
e.hideMaps = [ 1092, 202201 ];
return e;
}
e.prototype.onLoad = function() {
var t = this;
this._homeMain = null;
this.hourID = 0;
a.MessageCenter.on(h.EvName.ADD_MAIN_MENU_EVENT, this.addMenu, this);
this.menuLayer.on(cc.Node.EventType.TOUCH_START, function(e) {
t._startP = e.getLocation();
a.MessageCenter.dispatch(h.EvName.END_SKILL_TRAINING);
}, this);
this.menuLayer.on(cc.Node.EventType.TOUCH_END, function(e) {
var o = e.getLocation();
if (!p.SchoolSquareModel.isLGIng && !c.SchoolModel.chuanGong && 8 != l.GSceneMgr.mode && Math.abs(o.y - t._startP.y) > 10) {
var i = cc.view.getVisibleSize();
t._startP.y < i.height && t._startP.y > 0 && (o.y < t._startP.y ? t.menuModel(3) : o.y > t._startP.y && t.menuModel(2));
e.stopPropagation();
}
}, this);
};
e.prototype.callBackMainMenu = function(t, e) {
this.menuModel(e);
};
e.prototype.addMenu = function() {
var t = this;
if (this._homeMain) this.setSceneUI(); else if (cc.isValid(this.menuLayer, !0) && this.gScene) {
var e = s.default.prefabs.get("home/HomeMainUI", cc.Prefab);
if (cc.isValid(this.menuLayer, !0) && e) {
var o = cc.instantiate(e);
this.menuLayer.addChild(o);
this._homeMain = o.addComponent("HomeMainUI");
this._homeMain.setMapID(this.gScene.id);
a.MessageCenter.on(h.EvName.MAIN_MENU_EVENT, this.callBackMainMenu, this);
this.setSceneUI();
} else s.default.prefabs.load("home/HomeMainUI", cc.Prefab, function(e, o) {
if (!e) {
var i = cc.instantiate(o);
t.menuLayer.addChild(i);
t._homeMain = i.addComponent("HomeMainUI");
t._homeMain.setMapID(t.gScene.id);
a.MessageCenter.on(h.EvName.MAIN_MENU_EVENT, t.callBackMainMenu, t);
t.setSceneUI();
}
});
}
};
e.prototype.menuModel = function(t) {
if (this._homeMain) if (0 == t) {
if (this._homeMain.node) {
this._homeMain.node.active = !1;
return;
}
} else if (1 == t) this._homeMain.node.active = !0; else if (2 == t) this._homeMain.showMenu(); else if (3 == t) this._homeMain.hideMenu(); else if (4 == t) {
this._homeMain.showMenu();
this._homeMain.downContainer.active = !1;
this._homeMain.tipLabel.active = !1;
} else if (5 == t) {
this._homeMain.downContainer.active = !0;
this._homeMain.tipLabel.active = !0;
} else 6 == t ? this._homeMain.actBtn && (this._homeMain.actBtn.active = !1) : 7 == t && this._homeMain.showMenu(!0);
this.setSceneUI();
};
e.prototype.setSceneUI = function() {
var t = l.GSceneMgr.getCurSceneID();
if (this._homeMain) {
for (var e = !0, o = 0; o < this.hideMaps.length; o++) if (this.hideMaps[o] == t) {
e = !1;
break;
}
this._homeMain.node.active = e;
}
};
e.prototype.addNewBtn = function(t) {
if (this._homeMain) {
this._homeMain.addNewButton(t);
this._homeMain.activeBtn.active = !1;
this._homeMain.noticeBtn.active = !1;
}
};
e.prototype.addNewDownBtn = function(t) {
this._homeMain && this._homeMain.addNewDownButton(t);
};
e.prototype.setHour = function(t) {
this.hourID = t;
this._homeMain && this._homeMain.setHour(this.hourID);
};
e.prototype.onDestroy = function() {
a.MessageCenter.off(h.EvName.MAIN_MENU_EVENT, this.callBackMainMenu, this);
a.MessageCenter.off(h.EvName.ADD_MAIN_MENU_EVENT, this.addMenu, this);
this.menuLayer.targetOff(this);
this._homeMain = null;
};
r([ g(u.GSceneMap) ], e.prototype, "gScene", void 0);
r([ g(cc.Node) ], e.prototype, "menuLayer", void 0);
return r([ d ], e);
}(cc.Component);
o.MainMenuMgr = m;
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../mgrs/BundleMgr": "BundleMgr",
"../../mgrs/GSceneMgr": "GSceneMgr",
"../../models/SchoolModel": "SchoolModel",
"../../models/SchoolSquareModel": "SchoolSquareModel",
"../../utils/EvName": "EvName",
"../GSceneMap": "GSceneMap"
} ],