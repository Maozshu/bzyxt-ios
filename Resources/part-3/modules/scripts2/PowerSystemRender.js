PowerSystemRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "36cedJi3FxN8YcdbS7dYcQT", "PowerSystemRender");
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
o.PowerSystemRender = void 0;
var r = t("./ChatCellBase"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/models/WorldChatModel"), p = cc._decorator.ccclass, h = function(t) {
s(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
};
e.prototype.setDatas = function(t) {
this.NameNode_label0.getComponent(cc.Label).string = c.getText(3216);
this.NameNode_label1.active = !1;
var e = parseInt(t.role_power_level), o = a.getItem(e, "fight_power"), i = "【" + t.role_name + "】" + c.getText(o.speak);
this.setSendContextStr(i);
this.time && t.sendTime && l.WorldChatModel.setTime(t.sendTime, this.time);
};
return n([ p ], e);
}(r.ChatCellBase);
o.PowerSystemRender = h;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/models/WorldChatModel": void 0,
"./ChatCellBase": "ChatCellBase"
} ],