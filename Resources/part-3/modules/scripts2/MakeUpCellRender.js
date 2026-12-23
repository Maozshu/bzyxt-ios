MakeUpCellRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "5fcf2tH4R9N0oQGhEgThXls", "MakeUpCellRender");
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
o.MakeUpCellRender = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/gui/uicomponents/UIComponent"), l = cc._decorator.ccclass, p = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.goodsName = null;
e.goodsDesc = null;
e.goodsLevel = null;
e.toggle = null;
e.obj = {};
e.callback = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.goodsName = this.getPathByNode("TitleLabel").getComponent(cc.Label);
this.goodsDesc = this.getPathByNode("LvNameLabel").getComponent(cc.Label);
this.goodsLevel = this.getPathByNode("LvLabel").getComponent(cc.Label);
this.goodsDesc.node.active = !1;
this.goodsLevel.node.active = !1;
};
e.prototype.start = function() {
this.addButtonListen(this.node, this, this.onClickToggle);
};
e.prototype.setData = function(t, e) {
this.obj = t;
this.callback = e;
if (0 == this.obj.id) this.goodsName.string = a.getText(965); else {
this.goodsDesc.node.active = !0;
this.goodsLevel.node.active = !0;
this.goodsName.string = a.getText(this.obj.name);
if (5 != this.obj.class) {
this.goodsLevel.string = this.obj.deduction[1];
var o = r.getItem(this.obj.deduction[0], "item");
this.goodsDesc.string = a.getText(o.Name);
} else {
this.goodsLevel.string = "";
this.goodsDesc.string = "";
}
}
1 == this.obj.on ? this.node.getComponent(cc.Toggle).isChecked = !0 : this.node.getComponent(cc.Toggle).isChecked = !1;
};
e.prototype.onClickToggle = function() {
this.callback && this.callback(this.obj);
};
return n([ l ], e);
}(c.UIComponent);
o.MakeUpCellRender = p;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0
} ],