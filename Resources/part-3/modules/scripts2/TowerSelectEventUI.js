TowerSelectEventUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "7e384KBi79NUJMXl1P/qpm/", "TowerSelectEventUI");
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
o.TowerSelectEventUI = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../scripts/models/TowerModel"), p = t("../../../scripts/gui/uicomponents/UIComponent"), h = cc._decorator.ccclass, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "towerUI/TowerSelectEventUI";
e.label = null;
e.bg = null;
e.uiNode = null;
e.toggle = null;
e.eventList = [];
e.eventBtnList = [];
e.curIndex = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.bg = this.getPathByNode("bg");
this.uiNode = this.getPathByNode("bg/UINode");
this.label = this.getPathByNode("bg/label");
for (var e = 0; e < 2; e++) {
var o = this.getPathByNode("bg/button" + (e + 1));
this.addButtonListen(o, this, this.onClick, e);
}
this.toggle = this.getPathByNode("bg/toggle");
this.toggle.removeFromParent(!1);
this.getPathByNode("bg").on(cc.Node.EventType.TOUCH_START, function() {
return !1;
}, this, !1);
};
e.prototype.start = function() {
this.showEventUI();
};
e.prototype.onClick = function(t) {
0 == t.node.tag1 && l.TowerModel.reqSelectTowerEvent(this.eventList[this.curIndex]);
c.PopUpMgr.removePopUp(this.node);
};
e.prototype.showEventUI = function() {
this.eventList = l.TowerModel.towerEventAy;
var t = this.eventList.length, e = this.uiNode.getComponent(cc.Layout), o = 70 * t + 60 * (t - 1);
e.paddingLeft = (this.uiNode.width - o) / 2;
e.paddingRight = (this.uiNode.width - o) / 2;
if (t > 0) {
this.showSelectEventIcon();
var i = r.getItem(this.eventList[0], "lh_event"), s = this.getEventIconData(i.type);
this.label.setPosition(cc.v3(this.label.position.x, -55));
var n = a.getText(4724).replace(/\[1\]/, a.getText(s.name));
4 == i.type && (n += "\n" + a.getText(6001147).replace(/\[1\]/, "" + l.TowerModel.toEatNum));
this.label.getComponent(cc.Label).string = n;
}
};
e.prototype.showSelectEventIcon = function() {
for (var t = 0; t < this.eventList.length; t++) {
var e = r.getItem(this.eventList[t], "lh_event"), o = this.getEventIconData(e.type);
this.addEventBtn(o.icon, t, this.toggle);
}
};
e.prototype.onSelectEvent = function(t) {
var e = t.node.tag1;
this.curIndex = e;
this.showEventState(e);
var o = r.getItem(this.eventList[e], "lh_event"), i = this.getEventIconData(o.type);
this.label.setPosition(cc.v3(this.label.position.x, -55));
var s = a.getText(4724).replace(/\[1\]/, a.getText(i.name));
4 == o.type && (s += "\n" + a.getText(6001147).replace(/\[1\]/, "" + l.TowerModel.toEatNum));
this.label.getComponent(cc.Label).string = s;
};
e.prototype.showEventState = function(t) {
for (var e = 0; e < this.eventBtnList.length; e++) this.eventBtnList[e].getComponent(cc.Toggle).isChecked = t == e;
};
e.prototype.getEventIconData = function(t) {
return {
1: {
name: 4725,
icon: "lh_8"
},
3: {
name: 4725,
icon: "lh_8"
},
4: {
name: 33774,
icon: "lh_2"
},
5: {
name: 4726,
icon: "lh_3"
},
9: {
name: 4725,
icon: "lh_8"
}
}[t];
};
e.prototype.addEventBtn = function(t, e, o) {
var i = cc.instantiate(o);
i.active = !0;
this.uiNode.addChild(i);
this.addButtonListen(i, this, this.onSelectEvent, e);
this.setSpriteFrameName(i, "ui/langhuan/lh", t);
this.eventBtnList.push(i);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.toggle.destroy();
};
return n([ h ], e);
}(p.UIComponent);
o.TowerSelectEventUI = d;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/TowerModel": void 0
} ],