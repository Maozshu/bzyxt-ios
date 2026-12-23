SectIntroductionItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "89ba3uiDTZBuqB42LjaPYC8", "SectIntroductionItem");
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
o.SectIntroductionItem = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/models/RankModel"), l = cc._decorator, h = l.ccclass, u = (l.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.des = null;
e.nameLabel = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.des = this.getPathByNode("des").getComponent(cc.Label);
this.nameLabel = this.getPathByNode("name").getComponent(cc.Label);
this.nameLabel.node.removeFromParent(!1);
var e = a.getItem(this.sect, "sectType"), o = [ c.getText(6004630), c.getText(6004631), c.getText(6004632), c.getText(e.name) + "：" ];
this.des.string = o[this.i];
this.loadItem();
};
e.prototype.setData = function(t, e, o) {
this.sect = t;
this.i = e;
this.rankList = o;
};
e.prototype.addItem = function(t, e) {
var o = cc.instantiate(this.nameLabel.node);
o.getComponent(cc.Label).string = e;
this.addButtonListen(o, this, this.onClick, t);
this.node.addChild(o);
};
e.prototype.loadItem = function() {
for (var t = [ 6, 3, 5, 4 ][this.i], e = !0, o = 0; o < this.rankList.length; o++) if (this.rankList[o].level == t) {
var i = "";
e || (i += "、");
i += this.rankList[o].userName;
this.addItem(this.rankList[o].roleID, i);
e = !1;
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.nameLabel.node.destroy();
};
e.prototype.onClick = function(t) {
p.RankModel.reqRankLook(t.node.tag1, 1);
};
return n([ h ], e);
}(r.UIComponent));
o.SectIntroductionItem = u;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/RankModel": void 0
} ],