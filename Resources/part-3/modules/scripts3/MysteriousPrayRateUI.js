MysteriousPrayRateUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "05879eEfG9Krr0Mgm152mEE", "MysteriousPrayRateUI");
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
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = cc._decorator.ccclass, l = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.itemTemplate = null;
e.pv = null;
e.pageTemplate = null;
e.round = 1;
e.lBtn = null;
e.rBtn = null;
e.title = null;
e.prefabName = "activeUI/mysteriousPray/MysteriousPrayRateUI";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.itemTemplate = this.getPathByNode("item");
this.pv = this.getPathByNode("bg/pv").getComponent(cc.PageView);
this.pageTemplate = this.getPathByNode("page");
this.title = this.getPathByNode("bg/title").getComponent(cc.Label);
this.lBtn = this.getPathByNode("bg/left");
this.rBtn = this.getPathByNode("bg/right");
this.addButtonListen(this.lBtn, this, this.onClick, 0);
this.addButtonListen(this.rBtn, this, this.onClick, 1);
var e = new cc.Component.EventHandler();
e.target = this.node;
e.component = "MysteriousPrayRateUI";
e.handler = "onChangePageEvt";
this.pv.pageEvents.push(e);
this.title.string = c.getText("6017777").replace(/\[1\]/, "1");
};
e.prototype.setData = function(t) {
this.round = t;
};
e.prototype.start = function() {
this.initPages();
};
e.prototype.initPages = function() {
var t = a.getTable("mysterywish_reward"), e = {};
for (var o in t) for (var i = 0; i < t[o].round.length; i++) {
var s = e[t[o].round[i]];
s || (s = e[t[o].round[i]] = []);
s.push(o);
}
var n = Object.keys(e).map(function(t) {
return +t;
});
n.sort(function(t, e) {
return t - e;
});
for (i = 0; i < n.length; i++) {
var r = e[n[i]], p = cc.instantiate(this.pageTemplate);
this.pv.addPage(p);
for (var l = 0; l < r.length; l++) {
var h = r[l], u = a.getItem(t[h].reward[0], "item"), d = cc.instantiate(this.itemTemplate);
d.getChildByName("chance").getComponent(cc.Label).string = t[h].probability + "%";
d.getChildByName("itemName").getComponent(cc.Label).string = c.getText(u.Name);
p.addChild(d);
}
}
this.pv.scrollToPage(n.indexOf(this.round), .2);
};
e.prototype.onClick = function(t) {
var e = t.node.tag1, o = this.pv.getCurrentPageIndex();
0 == e ? o-- : o++;
o < 0 ? o = 0 : o >= this.pv.getPages().length && (o = this.pv.getPages().length - 1);
this.pv.scrollToPage(o, .5);
};
e.prototype.onChangePageEvt = function() {
var t = this.pv.getCurrentPageIndex();
this.lBtn.active = t > 0;
this.rBtn.active = t < this.pv.getPages().length - 1;
this.title.string = c.getText("6017777").replace(/\[1\]/, t + 1);
};
return n([ p ], e);
}(r.UIComponent);
o.default = l;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0
} ],