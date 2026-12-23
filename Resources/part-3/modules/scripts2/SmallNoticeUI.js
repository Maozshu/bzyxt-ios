SmallNoticeUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "13099Fnh+FNHKydLfx48bnJ", "SmallNoticeUI");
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
var r = t("../../../scripts/gameconfigs/AppData"), a = t("../../../scripts/gameconfigs/Platform"), c = t("../../../scripts/models/ServerListModel"), l = t("../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../scripts/mgrs/LoginMgr"), h = t("../../../scripts/core/ui/mgrs/PopUpMgr"), d = t("../../../scripts/net/NetMgr"), u = cc._decorator, g = u.ccclass, f = u.property, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.item = null;
e.content = null;
return e;
}
e.prototype.onLoad = function() {
this.item.removeFromParent(!1);
if (!p.LoginMgr.isMiniIos(2)) {
var t = this.getPostStr(), e = this;
try {
d.NetMgr.http.httpPost("https://notice-server.maple-game.com:9100/defend/bz/notice/getNoticeById", t).then(function(t) {
e.initData(t);
});
} catch (t) {}
}
};
e.prototype.getPostStr = function() {
var t = r.platformID > 0 ? r.platfStr : "meple";
return "noticeType=0&" + (p.LoginMgr.checkMiniGame() ? "serverType=6" : "meple1402" == r.platfStr || "meple1401" == r.platfStr ? "serverType=8" : "tw" == r.lang ? "serverType=4" : r.platfStr == a.HUAREN ? "channelCode=huaren" : cc.sys.isNative ? cc.sys.os == cc.sys.OS_IOS ? "serverType=2" : 0 == r.platformID && 3 == c.sListModel.channel ? "serverType=3" : "channelCode=" + t : "serverType=0");
};
e.prototype.initData = function(t) {
if (200 == t.statusCode) {
var e = t.data;
if (e) for (var o = 0; o < e.length; o++) {
var i = cc.instantiate(this.item);
i.getComponent("NoticeItem").setStr(e[o].notice_name, e[o].notice_content, 0 == o);
this.content.addChild(i);
}
}
};
e.prototype.onBack = function() {
h.PopUpMgr.removePopUp(this.node);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
};
n([ f(cc.Node) ], e.prototype, "item", void 0);
n([ f(cc.Node) ], e.prototype, "content", void 0);
return n([ g ], e);
}(l.UIComponent);
o.default = m;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/AppData": void 0,
"../../../scripts/gameconfigs/Platform": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/LoginMgr": void 0,
"../../../scripts/models/ServerListModel": void 0,
"../../../scripts/net/NetMgr": void 0
} ],