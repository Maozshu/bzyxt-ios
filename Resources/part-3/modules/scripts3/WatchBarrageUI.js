WatchBarrageUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "dbda2aaPDdM14swVMt6pC+N", "WatchBarrageUI");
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
o.WatchBarrageUI = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/utils/EvName"), p = cc._decorator.ccclass, l = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.barrageData = {
0: [],
1: [],
2: [],
3: [],
4: []
};
e.moveSpeedAy = [ 75, 90, 75, 90, 75 ];
e.lastTxt = [];
e.randomTempMap = [ 0, 1, 2, 3, 4 ];
e.messageContent = {
0: [],
1: [],
2: [],
3: [],
4: []
};
e.lastPoxTxt = [];
e.timeIndex = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
for (var e = 0; e < 5; e++) {
var o = this.getPathByNode("Label" + e);
o.getComponent(cc.Label).string = "";
this.lastTxt.push(o);
this.lastPoxTxt.push(o.position);
}
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(c.EvName.BARRAGE_MESSAGE_EVENT, this.addMessageText, this);
r.MessageCenter.on(c.EvName.SET_DANMU_STATE_EVENT, this.onSetBarrageSate, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(c.EvName.BARRAGE_MESSAGE_EVENT, this.addMessageText, this);
r.MessageCenter.off(c.EvName.SET_DANMU_STATE_EVENT, this.onSetBarrageSate, this);
};
e.prototype.start = function() {
this.timeIndex = setInterval(this.updateShowBarrage.bind(this), 14);
};
e.prototype.showBarrageEffect = function(t, e) {
var o = this.node.width, i = this.lastTxt[t].y, s = this.lastTxt[t].z;
this.lastTxt[t].active = !0;
this.lastTxt[t].tag1 = t;
var n = this.lastTxt[t].getComponent(cc.Label);
n.string = e;
n._forceUpdateRenderData();
var r = -o / 2 - this.lastTxt[t].width, a = this, c = this.lastTxt[t];
cc.tween(c).to(7, {
position: cc.v3(r, i, s)
}).call(function() {
c.getComponent(cc.Label).string = "";
a.lastTxt[c.tag1].x = a.lastPoxTxt[c.tag1].x;
}).start();
};
e.prototype.addMessageText = function(t, e) {
cc.log("=============弹幕===============");
0 == this.randomTempMap.length && (this.randomTempMap = [ 0, 1, 2, 3, 4 ]);
var o = Math.floor(Math.random() * this.randomTempMap.length), i = this.randomTempMap[o];
this.messageContent[i].push(e);
this.randomTempMap.splice(o, 1);
this.messageContent[i].sort(function(t, e) {
var o = t.priority ? t.priority : 100, i = e.priority ? e.priority : 100;
return o < i ? 1 : o > i ? -1 : 0;
});
};
e.prototype.onSetBarrageSate = function(t, e) {
for (var o = 0; o < this.lastTxt.length; o++) this.lastTxt[o].getComponent(cc.Label).string.length > 0 && (this.lastTxt[o].active = e);
};
e.prototype.startActionBarrage1 = function(t) {
if (this.messageContent[t].length) {
var e = this.messageContent[t].shift();
this.showBarrageEffect(t, e.content);
}
};
e.prototype.updateShowBarrage = function() {
for (var t = 0; t < 5; t++) 0 == this.lastTxt[t].getComponent(cc.Label).string.length && this.startActionBarrage1(t);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.timeIndex > 0 && clearInterval(this.timeIndex);
};
return n([ p ], e);
}(a.UIComponent);
o.WatchBarrageUI = l;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/utils/EvName": void 0
} ],