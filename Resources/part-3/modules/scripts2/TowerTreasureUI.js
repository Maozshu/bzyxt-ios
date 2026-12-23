TowerTreasureUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8c825ROrm1DeZKcmuzhskBt", "TowerTreasureUI");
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
o.TowerTreasureUI = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/models/TowerModel"), l = t("../../../scripts/gui/uicomponents/Alert"), p = t("../../../scripts/gui/uicomponents/UIComponent"), h = cc._decorator.ccclass, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "towerUI/TowerTreasureUI";
e.box = null;
e.pirze = null;
e.labels = [];
e.label = null;
e.title = null;
e.numAy = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.numAy = [ 0, 0, 0 ];
for (var e = 0; e < 2; e++) {
var o = this.getPathByNode("Bg/button" + (e + 1));
this.addButtonListen(o, this, this.onClick, e);
}
for (e = 0; e < 3; e++) {
var i = this.getPathByNode("Bg/box/label" + (e + 1));
this.labels.push(i);
}
this.box = this.getPathByNode("Bg/box");
this.pirze = this.getPathByNode("Bg/pirze");
var s = this.getPathByNode("Bg/box/hundredsup");
this.addButtonListen(s, this, this.onLabelClick, 0);
var n = this.getPathByNode("Bg/box/hundredsdown");
this.addButtonListen(n, this, this.onLabelClick, 1);
var r = this.getPathByNode("Bg/box/tensup");
this.addButtonListen(r, this, this.onLabelClick, 2);
var a = this.getPathByNode("Bg/box/tensdown");
this.addButtonListen(a, this, this.onLabelClick, 3);
var c = this.getPathByNode("Bg/box/onesup");
this.addButtonListen(c, this, this.onLabelClick, 4);
var l = this.getPathByNode("Bg/box/onesdown");
this.addButtonListen(l, this, this.onLabelClick, 5);
this.label = this.getPathByNode("Bg/Label");
this.title = this.getPathByNode("Bg/title");
this.getPathByNode("Bg").on(cc.Node.EventType.TOUCH_START, function() {
return !1;
}, this, !1);
};
e.prototype.start = function() {
var t = this;
this.setSpriteFrame(this.pirze, "ui/langhuan/" + this.data.picture, !0, function() {
t.title.getComponent(cc.Label).string = r.getText(t.data.name);
if (2 == t.data.type) t.box.active = !0; else if (3 == t.data.type) {
t.label.active = !0;
for (var e = "", o = 0; o < t.data.secret.length; o++) e += t.data.secret[o] + "    ";
t.label.getComponent(cc.Label).string = e;
}
});
};
e.prototype.onClick = function(t) {
if (0 == t.node.tag1) if (2 == this.data.type) {
var e = this.numAy[0] + "" + this.numAy[1] + this.numAy[2];
c.TowerModel.reqChooseSecretEvent(this.data.id, e);
} else 3 == this.data.type ? l.default.show(r.getText(1620)) : c.TowerModel.reqChooseSecretEvent(this.data.id);
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.onLabelClick = function(t) {
var e = t.node.tag1;
0 == e ? this.numAy[0] < 9 ? this.numAy[0] += 1 : this.numAy[0] = 0 : 1 == e ? this.numAy[0] > 0 ? this.numAy[0] -= 1 : this.numAy[0] = 9 : 2 == e ? this.numAy[1] < 9 ? this.numAy[1] += 1 : this.numAy[1] = 0 : 3 == e ? this.numAy[1] > 0 ? this.numAy[1] -= 1 : this.numAy[1] = 9 : 4 == e ? this.numAy[2] < 9 ? this.numAy[2] += 1 : this.numAy[2] = 0 : 5 == e && (this.numAy[2] > 0 ? this.numAy[2] -= 1 : this.numAy[2] = 9);
for (var o = 0; o < this.numAy.length; o++) this.labels[o].getComponent(cc.Label).string = this.numAy[o];
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
c.TowerModel.towerTreasureUI = null;
};
return n([ h ], e);
}(p.UIComponent);
o.TowerTreasureUI = d;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/TowerModel": void 0
} ],