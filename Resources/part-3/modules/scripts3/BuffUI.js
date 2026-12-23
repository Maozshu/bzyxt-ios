BuffUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "67039V4UDxK5KdY4r8kALXg", "BuffUI");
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
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/gameconfigs/CFMgr"), p = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/gui/uicomponents/UIComponent"), h = t("../../../scripts/utils/EvName"), u = cc._decorator.ccclass, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "battle/buffUI";
e.nameLabel = null;
e.content = null;
e.itemTemp = null;
e.layout = null;
e.buffs = [];
e.markType = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameLabel = this.getPathByNode("nameLabel");
this.content = this.getPathByNode("ScrollView/view/content");
this.itemTemp = this.getPathByNode("ScrollView/view/itemNode");
this.itemTemp.removeFromParent(!1);
this.layout = this.content.getComponent("UISuperLayout");
var e = new cc.Component.EventHandler();
e.target = this.node;
e.component = "BuffUI";
e.handler = "onRefreshEvent";
this.layout.refreshItemEvents.push(e);
var o = this.getPathByNode("Button");
this.addButtonListen(o, this, this.onClick);
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(h.EvName.UPDATE_BUFF_UI, this.changBuffData, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(h.EvName.UPDATE_BUFF_UI, this.changBuffData, this);
};
e.prototype.start = function() {
this.buffs = this.data.buffs;
this.markType = this.data.markType;
this.nameLabel.getComponent(cc.Label).string = this.data.playerName;
this.layout.total(this.buffs.length);
};
e.prototype.onRefreshEvent = function(t, e) {
var o = this.buffs[e];
if (o) {
var i = c.getItem(o.id, "buff"), s = t.getChildByName("titleLabel");
s.getComponent(cc.Label).string = p.getText(i.Name);
s.color = cc.color(o.color);
var n = t.getChildByName("numLabel");
n.color = cc.color(o.color);
if (270 == i.Effect || 247 == i.Effect) {
o.dmgHp234x ? n.getComponent(cc.Label).string = Math.floor(o.dmgHp234x).toString() : n.getComponent(cc.Label).string = "";
return;
}
if (9999 == i.round) {
n.getComponent(cc.Label).string = "";
o.dj && (n.getComponent(cc.Label).string = p.getText(5057).replace(/\[1\]/, o.ovrlp));
} else if (99999 == i.round) {
n.getComponent(cc.Label).string = "";
o.dj && (n.getComponent(cc.Label).string = p.getText(5057).replace(/\[1\]/, o.ovrlp));
} else {
o.dj ? o.hasOwnProperty("cj") ? n.getComponent(cc.Label).string = p.getText(5057).replace(/\[1\]/, o.ovrlp) : n.getComponent(cc.Label).string = p.getText(5057).replace(/\[1\]/, o.ovrlp) + "-1/" + o.rl + p.getText(5056) : n.getComponent(cc.Label).string = o.rl + p.getText(5056);
2376 != o.id && 2364 != o.id || (n.getComponent(cc.Label).string = "");
}
}
};
e.prototype.changBuffData = function(t, e) {
var o = [];
if (0 == this.markType) {
for (var i = 0; i < e[0].length; i++) {
var s = e[0][i];
if (169 != (r = c.getItem(s.id, "buff")).Effect && (!s.dj || 0 != s.ovrlp)) {
s.color = "#24FF00";
o.push(s);
}
}
var n = [];
for (i = 0; i < e[2].length; i++) {
s = e[2][i];
var r = c.getItem(s.id, "buff");
if (!s.dj || 0 != s.ovrlp) {
s.color = "#FF0000";
270 == r.Effect ? o.push(s) : n.push(s);
}
}
Array.prototype.push.apply(o, n);
} else {
for (i = 0; i < e[1].length; i++) {
s = e[1][i];
if (169 != (r = c.getItem(s.id, "buff")).Effect && (!s.dj || 0 != s.ovrlp)) {
s.color = "#24FF00";
o.push(s);
}
}
for (n = [], i = 0; i < e[3].length; i++) {
s = e[3][i], r = c.getItem(s.id, "buff");
if (!s.dj || 0 != s.ovrlp) {
s.color = "#FF0000";
270 == r.Effect ? o.push(s) : n.push(s);
}
}
Array.prototype.push.apply(o, n);
}
this.data.buffs = o;
this.buffs = o;
this.layout.total(this.buffs.length);
};
e.prototype.onClick = function() {
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.itemTemp.destroy();
};
return n([ u ], e);
}(l.UIComponent);
o.default = d;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/utils/EvName": void 0
} ],