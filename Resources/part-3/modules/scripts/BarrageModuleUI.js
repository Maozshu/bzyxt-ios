BarrageModuleUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "cb103gjC1ZCbJpElESm4hZ5", "BarrageModuleUI");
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
o.BarrageModuleUI = void 0;
var a = t("../../gameconfigs/LangMgr"), s = t("../uicomponents/UIComponent"), l = t("../../core/events/MessageCenter"), c = t("../../utils/EvName"), p = t("../../models/CopyTeamModel"), h = t("../../mgrs/LocalStorageMgr"), u = t("../../models/RoleOtherInfo"), f = t("../../mgrs/BundleMgr"), d = cc._decorator.ccclass, g = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.showState = !1;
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
h.LocalStorageMgr.getItem("danmu") && (this.showState = h.LocalStorageMgr.getItem("danmu"));
};
e.prototype.addEventListeners = function() {
l.MessageCenter.on(c.EvName.BARRAGE_MESSAGE_EVENT, this.addMessageText, this);
l.MessageCenter.on(c.EvName.SET_DANMU_STATE_EVENT, this.onSetBarrageSate, this);
l.MessageCenter.on(c.EvName.ADD_DANMU_MESSAGE_EVENT, this.onAddBarrageSate, this);
};
e.prototype.removeEventListeners = function() {
l.MessageCenter.off(c.EvName.BARRAGE_MESSAGE_EVENT, this.addMessageText, this);
l.MessageCenter.off(c.EvName.SET_DANMU_STATE_EVENT, this.onSetBarrageSate, this);
l.MessageCenter.off(c.EvName.ADD_DANMU_MESSAGE_EVENT, this.onAddBarrageSate, this);
};
e.prototype.start = function() {
this.timeIndex = setInterval(this.updateShowBarrage.bind(this), 14);
};
e.prototype.showBarrageEffect = function(t, e, o) {
var i = this.node.width, n = this.lastTxt[t].y, r = this.lastTxt[t].z;
this.lastTxt[t].active = !0;
this.lastTxt[t].tag1 = t;
this.lastTxt[t].getComponent(cc.Label).string = e;
this.lastTxt[t].color = o;
var a = this, s = this.lastTxt[t];
cc.tween(s).to(10, {
position: cc.v3(-i, n, r)
}).call(function() {
s.getComponent(cc.Label).string = "";
a.lastTxt[s.tag1].x = a.lastPoxTxt[s.tag1].x;
}).start();
};
e.prototype.checkGIF = function(t) {
var e = -1, o = f.default.common.getDirWithPath("ui/chat/gifs").length;
if (0 == t.indexOf("g/#") && t.length > 3) {
var i = parseInt(t.slice(3));
i >= 0 && i < o && (e = i);
}
return e;
};
e.prototype.addContent = function(t) {
var e = t.SendContext;
if (!(this.checkGIF(e) >= 0)) {
0 == this.randomTempMap.length && (this.randomTempMap = [ 0, 1, 2, 3, 4 ]);
var o = Math.floor(Math.random() * this.randomTempMap.length), i = this.randomTempMap[o];
this.messageContent[i].push(t);
this.randomTempMap.splice(o, 1);
}
};
e.prototype.addMessageText = function(t, e) {
cc.log("=============弹幕===============");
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
var e = u.RoleOtherInfo.changeInputWordStr(this.messageContent[t][0].SenderName), o = this.messageContent[t][0].SendContext;
0 == o.indexOf("s/") && (o = o.slice(2));
var i = this.messageContent[t][0].channelValue;
null == i && (i = 0);
var n = [ cc.color(0, 0, 0, 255), cc.color(0, 139, 0, 255), cc.color(238, 173, 14, 255), cc.color(0, 139, 0, 255) ], r = "";
switch (i) {
case 1:
p.CopyTeamModel.judgeChatIsLeader(this.messageContent[t][0].SenderId) && (e = "【" + a.getText(3364) + "】" + e);
r = e + ":" + o;
break;

case 2:
r = (e = "【" + a.getText(3355) + "】") + ":" + o;
break;

case 3:
r = o;
break;

default:
r = e + ":" + o;
}
this.messageContent[t].splice(0, 1);
this.showBarrageEffect(t, r, n[i]);
}
};
e.prototype.updateShowBarrage = function() {
if (this.showState) for (var t = 0; t < 5; t++) 0 == this.lastTxt[t].getComponent(cc.Label).string.length && this.startActionBarrage1(t);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.timeIndex > 0 && clearInterval(this.timeIndex);
};
return r([ d ], e);
}(s.UIComponent);
o.BarrageModuleUI = g;
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../gameconfigs/LangMgr": "LangMgr",
"../../mgrs/BundleMgr": "BundleMgr",
"../../mgrs/LocalStorageMgr": "LocalStorageMgr",
"../../models/CopyTeamModel": "CopyTeamModel",
"../../models/RoleOtherInfo": "RoleOtherInfo",
"../../utils/EvName": "EvName",
"../uicomponents/UIComponent": "UIComponent"
} ],