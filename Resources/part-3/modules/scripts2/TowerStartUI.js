TowerStartUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "775e0A3GudDiYkKcTUejBGc", "TowerStartUI");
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
o.TowerStartUI = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/models/TowerModel"), l = t("../../../scripts/gui/uicomponents/Alert"), p = t("../../../scripts/gui/uicomponents/UIComponent"), h = t("../../../scripts/models/ColorVerModel"), d = cc._decorator.ccclass, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "towerUI/TowerStartUI";
e.label3 = null;
e.label4 = null;
e.label6 = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.label3 = this.getPathByNode("Bg/frame3_3/label3");
this.label4 = this.getPathByNode("Bg/label4");
this.label6 = this.getPathByNode("Bg/label6");
for (var e = 1; e < 5; e++) {
var o = this.getPathByNode("Bg/button" + e);
this.addButtonListen(o, this, this.onClick, e);
}
this.getPathByNode("Bg").on(cc.Node.EventType.TOUCH_START, function() {
return !1;
}, this, !1);
};
e.prototype.start = function() {
this.label3.getComponent(cc.Label).string = r.getText(3049).replace(/\[1\]/, this.data[0]);
this.label4.getComponent(cc.Label).string = r.getText(3053) + ": " + this.data[1];
var t = 0;
this.data[2].hasOwnProperty(5) && (t = this.data[2][5]);
this.label6.getComponent(cc.Label).string = r.getText(3050) + r.getText(3051) + " " + t;
};
e.prototype.onClick = function(t) {
var e = t.node.tag1;
if (1 == e) {
a.PopUpMgr.removePopUp(this.node);
c.TowerModel.reqTowerRankList();
} else if (2 == e) l.default.show(r.getText(3043)); else if (3 == e) if (c.TowerModel.challengeTime <= 0) l.default.show(r.getText(3075)); else {
a.PopUpMgr.removePopUp(this.node);
h.ColorVerModel.changeColorBeforeEnter(function() {
c.TowerModel.startChanllengeTower();
}, 0);
} else if (4 == e) {
if (c.TowerModel.challengeTime <= 0) {
l.default.show(r.getText(3075));
return;
}
a.PopUpMgr.removePopUp(this.node);
c.TowerModel.reqGetNewSweepTowerData();
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
c.TowerModel.towerStartUI = null;
};
return n([ d ], e);
}(p.UIComponent);
o.TowerStartUI = u;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/ColorVerModel": void 0,
"../../../scripts/models/TowerModel": void 0
} ],