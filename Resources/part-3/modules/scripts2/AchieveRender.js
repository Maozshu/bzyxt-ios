AchieveRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "16b25cpSH1PHKxPg2uYCobf", "AchieveRender");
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
o.AchieveRender = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../scripts/mgrs/TimeMgr"), h = t("../../../scripts/models/AchieveModel"), d = t("../../../scripts/utils/EvName"), u = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.bg = null;
e.title = null;
e.btn = null;
e.tag1 = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.tag1 = 0;
this.bg = this.getPathByNode("Bg");
var e = this.getPathByNode("Bg1");
this.addButtonListen(e, this, this.onSelectClick);
this.title = this.getPathByNode("Bg1/LvLabel");
this.btn = this.getPathByNode("button");
this.addButtonListen(this.btn, this, this.onClick);
};
e.prototype.start = function() {
this.dataChanged();
};
e.prototype.setData = function(t, e) {
this.data = t;
this.tag1 = e;
};
e.prototype.onClick = function() {
var t = 1, e = h.AchieveModel.getAchieveData();
e.hasOwnProperty("e") && e.e == this.data.id && (t = 0);
h.AchieveModel.reqEquipTitle(this.data.id, t, this.tag1);
};
e.prototype.onSelectClick = function() {
r.MessageCenter.dispatch(d.EvName.ACHIEVE_SELECT_ITEM, {
tage: this.tag1
});
};
e.prototype.dataChanged = function() {
var t = h.AchieveModel.getAchieveEndT(this.data.id), e = p.TimeMgr.getSTimestamp(), o = t < 0 || e < t, i = t > 0 && e < t, s = c.getText(this.data.name) + (i ? "（" + this.showDayTime(t) + "）" : "");
this.bg.active = this.data.on;
this.title.color = cc.color(0, 0, 0, 255);
this.title.getComponent(cc.Label).string = s;
this.btn.active = this.data.on;
var n = h.AchieveModel.getAchieveData();
if (n.hasOwnProperty(this.data.id)) {
var r = a.getItem(this.data.id, "player_title");
r.color.length > 0 && (this.title.color = cc.color(r.color[0], r.color[1], r.color[2], 255));
}
if (n.hasOwnProperty("e") && n.e == this.data.id) this.btn.getComponentInChildren(cc.Label).string = c.getText(60); else if (n.hasOwnProperty(this.data.id) && o) this.btn.getComponentInChildren(cc.Label).string = c.getText(55); else {
this.btn.active = !1;
this.title.color = cc.color(150, 150, 150, 255);
}
};
e.prototype.showDayTime = function(t) {
var e = p.TimeMgr.getSTimestamp(), o = Math.floor((t - e) / 864e5);
return o > 0 ? o + c.getText(3784) : c.getText(6000830);
};
return n([ u ], e);
}(l.UIComponent);
o.AchieveRender = g;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/models/AchieveModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],