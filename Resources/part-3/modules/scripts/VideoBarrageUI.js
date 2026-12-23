VideoBarrageUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "4db1dIYye1PfqxByHumOutx", "VideoBarrageUI");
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
o.VideoBarrageUI = void 0;
var a = t("../uicomponents/UIComponent"), s = t("../../core/events/MessageCenter"), l = t("../../utils/EvName"), c = t("../../models/WorldChatModel"), p = t("../../models/RoleOtherInfo"), h = cc._decorator.ccclass, u = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.showState = !0;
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
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
for (var e = 0; e < 5; e++) {
var o = this.getPathByNode("Label" + e);
o.getComponent(cc.Label).string = "";
this.lastTxt.push(o);
}
};
e.prototype.start = function() {};
e.prototype.update = function() {
if (this.showState) for (var t = 0; t < 5; t++) 0 == this.lastTxt[t].getComponent(cc.Label).string.length && this.startActionBarrage1(t);
};
e.prototype.showBarrageEffect = function(t, e) {
var o = this.node.width;
this.lastTxt[t].x = o;
var i = this.lastTxt[t].y, n = this.lastTxt[t].z;
this.lastTxt[t].active = !0;
this.lastTxt[t].getComponent(cc.Label).string = e;
var r = this.lastTxt[t];
cc.tween(r).to(10, {
position: cc.v3(-o, i, n)
}).call(function() {
r.getComponent(cc.Label).string = "";
}).start();
};
e.prototype.addEventListeners = function() {
s.MessageCenter.on(l.EvName.BARRAGE_MESSAGE_EVENT, this.addMessageText, this);
s.MessageCenter.on(l.EvName.SET_DANMU_STATE_EVENT, this.onSetBarrageSate, this);
};
e.prototype.removeEventListeners = function() {
s.MessageCenter.off(l.EvName.BARRAGE_MESSAGE_EVENT, this.addMessageText, this);
s.MessageCenter.off(l.EvName.SET_DANMU_STATE_EVENT, this.onSetBarrageSate, this);
};
e.prototype.addContent = function(t) {
for (var e = 0; e < t.length; e++) {
0 == this.randomTempMap.length && (this.randomTempMap = [ 0, 1, 2, 3, 4 ]);
var o = Math.floor(Math.random() * this.randomTempMap.length), i = this.randomTempMap[o], n = "[" + p.RoleOtherInfo.changeInputWordStr(t[e].user_name) + "]" + t[e].insert_content;
if (1 == c.WorldChatModel.lookVideoType) {
var r = t[e].unique_user_name.split("_");
n = r[0] + "[" + r[1] + "]" + t[e].insert_content;
}
this.messageContent[i].push(n);
this.randomTempMap.splice(o, 1);
}
};
e.prototype.addMessageText = function(t, e) {
0 == this.randomTempMap.length && (this.randomTempMap = [ 0, 1, 2, 3, 4 ]);
var o = Math.floor(Math.random() * this.randomTempMap.length), i = this.randomTempMap[o];
this.messageContent[i].push(e);
this.randomTempMap.splice(o, 1);
};
e.prototype.onAddBarrageSate = function(t, e) {
var o = e;
this.addContent(o);
};
e.prototype.onSetBarrageSate = function(t, e) {
this.showState = e;
for (var o = 0; o < this.lastTxt.length; o++) this.lastTxt[o].getComponent(cc.Label).string.length > 0 && (this.lastTxt[o].active = e);
};
e.prototype.startActionBarrage1 = function(t) {
if (this.messageContent[t].length) {
var e = this.messageContent[t][0];
this.messageContent[t].splice(0, 1);
this.showBarrageEffect(t, e);
}
};
return r([ h ], e);
}(a.UIComponent);
o.VideoBarrageUI = u;
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../models/RoleOtherInfo": "RoleOtherInfo",
"../../models/WorldChatModel": "WorldChatModel",
"../../utils/EvName": "EvName",
"../uicomponents/UIComponent": "UIComponent"
} ],