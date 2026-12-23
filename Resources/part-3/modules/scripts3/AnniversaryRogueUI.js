AnniversaryRogueUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f55e3O9y4JK+4FSCzeXvJx6", "AnniversaryRogueUI");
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
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../model3/AnniversaryModel"), l = t("../../../scripts/core/ui/mgrs/PopUpMgr"), h = cc._decorator.ccclass, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e._curIdx = 0;
e.content = null;
e.prefabName = "activeUI/anniversary/AnniversaryRogueUI";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.content = this.getPathByNode("content");
var e = this.getPathByNode("back");
this.addButtonListen(e, this, this.onClickBack);
};
e.prototype.start = function() {
for (var t = {
1: "#00FF00",
2: "#0000FF"
}, e = this.content.children, o = 0; o < e.length; o++) {
var i = e[o], s = this.data[o + 1];
if (s && !cc.js.isEmptyObject(s)) {
var n = a.getItem(s[1], "rogue_level"), r = a.getItem(s[2], "rogue_point"), p = t[n.season] ? t[n.season] : "#000000", l = i.getChildByName("title").getComponent(cc.Label), h = i.getChildByName("fName").getComponent(cc.Label), u = i.getChildByName("dName").getComponent(cc.Label), d = i.getChildByName("mask"), g = i.getChildByName("des").getComponent(cc.Label);
d.active = !1;
l.string = c.getText(6007139 + o);
h.string = s[0];
u.string = c.getText(n.chapter);
u.node.color = cc.color().fromHEX(p);
g.string = c.getText(6007144).replace(/\[1\]/, "" + r.floor).replace(/\[2\]/, "" + s[3]).replace(/\[3\]/, "" + s[4]);
this.addButtonListen(i, this, this.onClickItem, o + 1);
}
}
};
e.prototype.onClickBack = function() {
l.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickItem = function(t) {
var e = t.node.tag1;
if (this._curIdx == e) p.AnniversaryModel.reqChooseAnnRogue(e); else {
this._curIdx > 0 && (this.content.children[this._curIdx - 1].getChildByName("mask").active = !1);
t.node.getChildByName("mask").active = !0;
this._curIdx = e;
}
};
return n([ h ], e);
}(r.UIComponent);
o.default = u;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../model3/AnniversaryModel": "AnniversaryModel"
} ],