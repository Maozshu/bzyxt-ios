TaskMapAnim: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e229a1D3ZpFLb6bhaZrBH75", "TaskMapAnim");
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
o.TaskMapAnim = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../scripts/mgrs/SoundMgr"), h = t("../../../scripts/core/events/MessageCenter"), u = t("../../../scripts/utils/EvName"), d = cc._decorator, g = d.ccclass, m = (d.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.map = null;
e.player = null;
e.draw = null;
e.bubble = null;
e.title = null;
e._id = 0;
e.out = cc.v2(0, 0);
e.path = [];
e.xLeft = 0;
e.speed = 60;
e._vx = 0;
e._vy = 0;
e._resolve = null;
e.toX = 0;
e.toY = 0;
e.fromX = 0;
e.fromY = 0;
e.idx = 0;
e.pScale = 0;
e.t = 0;
e.callback = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.map = this.getPathByNode("map1");
this.player = this.getPathByNode("map1/player");
this.player.getScale(this.out);
this.pScale = this.out.x;
this.bubble = this.getPathByNode("map1/bubble");
this.title = this.getPathByNode("map1/bubble/title").getComponent(cc.Label);
var e = this.getPathByNode("backBtn");
e.active = !1;
e && this.addButtonListen(e, this, this.onBackBtn);
};
e.prototype.setData = function(t, e) {
var o = this;
this._id = t;
this.callback = e;
a.getItem(t, "roadride").road.split("|").forEach(function(t) {
var e = t.split(","), i = {
x: parseInt(e[0]),
y: parseInt(e[1])
};
o.path.push(i);
});
};
e.prototype.onBackBtn = function() {
p.PopUpMgr.removePopUp(this.node);
};
e.prototype.start = function() {
var t = cc.view.getVisibleSize();
this.xLeft = t.width - this.map.width;
if (0 != this.path.length) {
var e = this.path[this.idx];
this.player.setPosition(e.x, e.y);
this.fromX = e.x;
this.fromY = e.y;
this.idx++;
this.moveNext();
l.SoundMgr.playMusic("mainscene", !1, !0);
l.SoundMgr.playEffect("ride", !0);
}
};
e.prototype.updateMapX = function() {
this.map.getPosition(this.out);
var t = -this.player.x;
t < this.xLeft && (t = this.xLeft);
this.out.x = t;
this.map.setPosition(this.out);
};
e.prototype.updateBubble = function() {
this.t <= 0 && (this.bubble.active = !1);
if (this.bubble.active) {
this.player.getPosition(this.out);
var t = this.out.x, e = this.out.y + 130;
this.bubble.setPosition(t, e);
}
};
e.prototype.moveNext = function() {
var t = this;
return new Promise(function(e) {
var o = t.path[t.idx];
t.toX = o.x;
t.toY = o.y;
var i = a.getItem(t._id, "roadride"), s = i.speed;
t.speed = s[t.idx - 1];
for (var n = i.talk.split("|"), r = 0, c = 0; c < n.length; c++) {
var p = n[c].split(",");
if (parseInt(p[0]) - 1 > t.idx) break;
if (parseInt(p[0]) - 1 == t.idx) {
r = parseInt(p[1]);
break;
}
}
r > 0 && t.showDialogue(r);
var l = Math.atan2(t.toY - t.player.position.y, t.toX - t.player.position.x);
t._vx = Math.cos(l) * t.speed;
t._vy = Math.sin(l) * t.speed;
t.out.x = t._vx > 0 ? -t.pScale : t.pScale;
t.out.y = t.pScale;
t.player.setScale(t.out);
t._resolve = e;
}).then(function() {
t.idx++;
t.idx < t.path.length ? t.moveNext() : t.moveEnd();
});
};
e.prototype.moveEnd = function() {
var t = this;
this.scheduleOnce(function() {
p.PopUpMgr.removePopUp(t.node);
}, 1);
};
e.prototype.showDialogue = function(t) {
this.bubble.active = !0;
this.title.overflow = cc.Label.Overflow.RESIZE_HEIGHT;
this.title.node.width = 200;
this.title.string = c.getText(t);
this.title._forceUpdateRenderData();
this.title.node.height < 2 * this.title.fontSize && (this.title.overflow = cc.Label.Overflow.NONE);
this.bubble.getComponent(cc.Layout).updateLayout();
this.t = 2;
};
e.prototype.update = function(t) {
if (this.player && !(this.idx >= this.path.length)) {
var e = this.player.position.x, o = this.player.position.y, i = e + this._vx * t, s = o + this._vy * t;
if ((e - this.toX) * (i - this.toX) + (o - this.toY) * (s - this.toY) <= 0) {
i = this.toX;
s = this.toY;
this._resolve();
}
this.player.setPosition(i, s);
this.updateMapX();
this.t > 0 && (this.t -= t);
this.t < 0 && (this.t = 0);
this.updateBubble();
if (this.draw) {
this.draw.clear();
this.draw.moveTo(this.fromX, this.fromY);
for (var n = 1; n < this.idx; n++) {
var r = this.path[n];
this.draw.lineTo(r.x, r.y);
}
this.draw.lineTo(i, s);
this.draw.stroke();
}
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
l.SoundMgr.stopEffect("ride");
h.MessageCenter.dispatch(u.EvName.CHANGE_BGM);
this.callback && this.callback();
};
return n([ g ], e);
}(r.UIComponent));
o.TaskMapAnim = m;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/SoundMgr": void 0,
"../../../scripts/utils/EvName": void 0
} ],