NoticeUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ed9f819VkxCiJIZ1nnBYeA9", "NoticeUI");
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
o.NoticeUI = void 0;
var r = t("../../../scripts/gameconfigs/AppData"), a = t("../../../scripts/models/ServerListModel"), c = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/utils/EvName"), p = t("../../../scripts/gui/uicomponents/UIComponent"), h = t("../../../scripts/gameconfigs/CFMgr"), d = t("../../../scripts/net/NetMgr"), u = t("../../../scripts/gameconfigs/Platform"), g = cc._decorator, f = g.ccclass, m = g.property, v = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "notice/NoticeUI";
e.backBtn = null;
e.webView = null;
e.webViewNative = null;
e.openBtn = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.backBtn = this.getPathByNode("UINode/TopNode/button");
this.addButtonListen(this.backBtn, this, this.onClick);
this.webView = this.getPathByNode("UINode/Bg/WebView");
this.webViewNative = this.getPathByNode("UINode/Bg/WebViewNative");
this.openBtn = this.getPathByNode("UINode/Bg/openBtn");
this.addButtonListen(this.openBtn, this, this.onOpen);
};
e.prototype.start = function() {
var t = this.getUrl();
this.webView.getComponent(cc.WebView).url = t;
this.webViewNative.getComponent(cc.WebView).url = t;
var e = h.getConstByID(255), o = null, i = h.getItem(r.platfStr, "recommend");
i && (o = i.download);
var s = 0 != e && cc.sys.isNative && (0 == r.platformID || "0" != o);
this.openBtn.active = s;
this.webView.active = !s;
this.webViewNative.active = s;
};
e.prototype.getUrl = function() {
var t = "https://notice.maple-game.com/bz/announcement/?noticeType=1&", e = r.platformID > 0 ? r.platfStr : "meple";
return t + ("tw" == r.lang ? "serverType=4&serverId=" + d.NetMgr.http.serverID : r.platfStr == u.HUAREN ? "channelCode=huaren" : cc.sys.isNative ? cc.sys.os == cc.sys.OS_IOS ? "serverType=2&serverId=" + d.NetMgr.http.serverID : 0 == r.platformID && 3 == a.sListModel.channel ? "serverType=3&serverId=" + d.NetMgr.http.serverID : "channelCode=" + e : "channelCode=" + r.platfStr);
};
e.prototype.onClick = function() {
c.MessageCenter.dispatch(l.EvName.REMOVE_NOTICE_UI);
};
e.prototype.onOpen = function() {
var t = null, e = h.getItem(r.platfStr, "recommend");
e && (t = e.download);
var o = "http://yxxc.maple-game.com/";
0 != r.platformID && (o = t);
cc.sys.openURL(o);
};
n([ m ], e.prototype, "prefabName", void 0);
n([ m ], e.prototype, "backBtn", void 0);
n([ m ], e.prototype, "webView", void 0);
return n([ f ], e);
}(p.UIComponent);
o.NoticeUI = v;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/AppData": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/Platform": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/ServerListModel": void 0,
"../../../scripts/net/NetMgr": void 0,
"../../../scripts/utils/EvName": void 0
} ],