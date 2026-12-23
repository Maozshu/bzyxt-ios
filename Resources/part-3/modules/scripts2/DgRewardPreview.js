DgRewardPreview: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "64d8egLbppKxqWDf+v9WE0z", "DgRewardPreview");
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
o.DgRewardPreview = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/models/InstDungeonModel"), l = t("../../../scripts/models/PackageModel"), p = t("../../../scripts/gui/uicomponents/UIComponent"), h = cc._decorator.ccclass, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "fuben/DgRewardPreview";
e.label1 = null;
e.label2 = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.label1 = this.getPathByNode("scrollview/view/content/item/Label1");
this.label2 = this.getPathByNode("scrollview/view/content/item/Label2");
};
e.prototype.start = function() {
var t = c.InstDungeonModel.killedNpc, e = "", o = "", i = {};
for (var s in t) {
var n = r.getItem(s, "fubennpcdrop");
if (0 != n.item) {
i.hasOwnProperty(n.item) || (i[n.item] = 0);
i[n.item] += t[s] * n.num;
}
}
for (var p in i) {
var h = r.getItem(p, "item");
e += "<color=#" + l.PackageModel.getItemLabelColor({
itemId: p
}) + ">" + a.getText(h.Name) + "</color>\n";
o += "x    " + i[p] + "\n";
}
this.label1.getComponent(cc.RichText).string = e;
this.label2.getComponent(cc.Label).string = o;
};
return n([ h ], e);
}(p.UIComponent);
o.DgRewardPreview = d;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/InstDungeonModel": void 0,
"../../../scripts/models/PackageModel": void 0
} ],