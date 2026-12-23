BulletCurtainUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a93e3X0+zlEXp3KPNAhbbhY", "BulletCurtainUI");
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
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/core/events/MessageCenter"), c = t("../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../scripts/utils/EvName"), l = cc._decorator.ccclass, h = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "BulletCurtainUI";
e.maskNode = null;
e.msgLabel = null;
e.contentArr = [];
e.contentArrTemp = [];
e.startPos = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.maskNode = this.getPathByNode("UINode/MaskNode");
this.msgLabel = this.getPathByNode("UINode/MaskNode/RichText");
this.startPos = cc.v2(this.maskNode.width / 2, 0);
0 == this.contentArr.length && (this.maskNode.active = !1);
this.msgLabel.position = cc.v3(this.startPos);
};
e.prototype.addEventListeners = function() {
a.MessageCenter.on(p.EvName.BULLET_CURTANIN, this.setContentData, this);
a.MessageCenter.on("bulletTest", this.test, this);
};
e.prototype.removeEventListeners = function() {
a.MessageCenter.off(p.EvName.BULLET_CURTANIN, this.setContentData, this);
a.MessageCenter.off("bulletTest", this.test, this);
};
e.prototype.setContentData = function(t, e) {
this.distinguishContent(e.Category, e.Content);
this.contentArr.length > 0 && this.startScroll();
};
e.prototype.distinguishContent = function(t, e) {
cc.log("======跑马灯数据==========", e);
var o = "", i = 0;
if (1 == t) {
var s = {
3: 8990,
4: 8991,
5: 8992,
6: 8993,
7: 8994
};
(e = JSON.parse(e)).hasOwnProperty("frequency") && (i = e.frequency);
o = r.getText(e.Dialog);
s[e.MatchType] && (o = o.replace(/\[1\]/, r.getText(s[e.MatchType])));
} else 3 != t && 999 != t || (o = e);
o.length > 0 && this.contentArr.push([ o, i ]);
};
e.prototype.test = function() {
this.contentArr.push([ "<color=#00ff00>Rich滚动内容  道具斤斤计较可接受你的发给你士大夫敢死队风格士大夫</c><color=#0fffff>Text</color>", 2 ]);
this.contentArr.length > 0 && this.startScroll();
};
e.prototype.startScroll = function() {
var t = this;
if (0 != this.contentArr.length) {
this.maskNode.active = !0;
if (null == this.msgLabel.getActionByTag(0) || 0 != this.msgLabel.getActionByTag(0).isDone()) {
var e = function() {
if (t.contentArr.length > 0) {
var o = t.contentArr.shift();
o[1] - 1 > 0 && t.contentArrTemp.push([ o[0], o[1] - 1 ]);
t.msgLabel.getComponent(cc.RichText).string = "<outline color=black width=3><b>" + o[0] + "</b></outline>";
t.msgLabel.position = cc.v3(t.startPos);
var i = t.msgLabel.width + t.maskNode.width, s = i / 100;
cc.tween(t.msgLabel).by(s, {
position: cc.v3(-i, 0, 0)
}).call(function() {
t.msgLabel.getComponent(cc.RichText).string = "";
t.msgLabel.position = cc.v3(t.startPos);
e();
}).tag(0).start();
} else {
t.maskNode.active = !1;
for (var n = 0; n < t.contentArrTemp.length; n++) t.contentArr.push(t.contentArrTemp[n]);
t.contentArrTemp = [];
t.startScroll();
}
};
e();
}
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
null != this.msgLabel.getActionByTag(0) && this.msgLabel.stopAction(this.msgLabel.getActionByTag(0));
};
return n([ l ], e);
}(c.UIComponent);
o.default = h;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/utils/EvName": void 0
} ],