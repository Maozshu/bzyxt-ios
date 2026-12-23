ChatPKBarrageUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "9c5192eY1ZEq545zxsXvnvK", "ChatPKBarrageUI");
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
o.ChatPKBarrageUI = void 0;
var a = t("../uicomponents/UIComponent"), s = t("../../core/events/MessageCenter"), l = t("../../utils/EvName"), c = t("../../gameconfigs/LangMgr"), p = t("../../models/ChatVSFightModel"), h = t("../uicomponents/Alert"), u = cc._decorator.ccclass, f = function(t) {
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
if (this.showState) for (var t = 0; t < 5; t++) 0 == this.lastTxt[t].getComponent(cc.Label).string.length && this.startActionBarrage(t);
};
e.prototype.startActionBarrage = function(t) {
if (this.messageContent[t].length) {
var e = this.messageContent[t][0];
this.messageContent[t].splice(0, 1);
this.showBarrageEffect(t, e);
}
};
e.prototype.showBarrageEffect = function(t, e) {
var o = this.node.width;
this.lastTxt[t].position.x = o;
var i = this.lastTxt[t].position.y, n = this.lastTxt[t].position.z;
this.lastTxt[t].active = !0;
this.lastTxt[t].getComponent(cc.Label).string = c.getText(e.TipsContentId).replace(/\[5\]/, e.UniqueRoleName);
this.lastTxt[t].getComponent(cc.Label)._forceUpdateRenderData();
this.addButtonListen(this.lastTxt[t], this, this.onTapCallBack);
this.lastTxt[t].tag1 = e.UniqueRoleId;
var r = this.lastTxt[t], a = cc.view.getVisibleSize().width;
cc.tween(r).to(10, {
position: cc.v3(-(.5 * a + r.width), i, n)
}).call(function() {
r.getComponent(cc.Label).string = "";
}).start();
};
e.prototype.onTapCallBack = function(t) {
p.ChatVSFightModel.startPkFight ? p.ChatVSFightModel.reqQuickWorldMatch(t.tag1) : h.default.show(c.getText(5907));
};
e.prototype.addEventListeners = function() {
s.MessageCenter.on(l.EvName.CHAT_PK_BURROR_EVENT, this.addMessageText, this);
};
e.prototype.removeEventListeners = function() {
s.MessageCenter.off(l.EvName.CHAT_PK_BURROR_EVENT, this.addMessageText, this);
};
e.prototype.addContent = function(t) {
0 == this.randomTempMap.length && (this.randomTempMap = [ 0, 1, 2, 3, 4 ]);
var e = Math.floor(Math.random() * this.randomTempMap.length), o = this.randomTempMap[e];
this.messageContent[o].push(t);
this.randomTempMap.splice(e, 1);
};
e.prototype.addMessageText = function(t, e) {
0 == this.randomTempMap.length && (this.randomTempMap = [ 0, 1, 2, 3, 4 ]);
var o = Math.floor(Math.random() * this.randomTempMap.length), i = this.randomTempMap[o];
this.messageContent[i].push(e);
this.randomTempMap.splice(o, 1);
};
e.prototype.onSetBarrageSate = function(t, e) {
this.showState = e;
for (var o = 0; o < this.lastTxt.length; o++) this.lastTxt[o].getComponent(cc.Label).string.length > 0 && (this.lastTxt[o].active = e);
};
return r([ u ], e);
}(a.UIComponent);
o.ChatPKBarrageUI = f;
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../gameconfigs/LangMgr": "LangMgr",
"../../models/ChatVSFightModel": "ChatVSFightModel",
"../../utils/EvName": "EvName",
"../uicomponents/Alert": "Alert",
"../uicomponents/UIComponent": "UIComponent"
} ],