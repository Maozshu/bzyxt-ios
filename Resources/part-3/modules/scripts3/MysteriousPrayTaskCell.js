MysteriousPrayTaskCell: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "27a599uwk9MIJujoMIHBAON", "MysteriousPrayTaskCell");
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
e.btn0 = null;
e.btn1 = null;
e.nameLabel = null;
e.desLabel = null;
e.title = null;
e.parent = null;
e.taskId = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.btn0 = this.getPathByNode("btn_0");
this.btn1 = this.getPathByNode("btn_1");
this.nameLabel = this.getPathByNode("name").getComponent(cc.Label);
this.desLabel = this.getPathByNode("des").getComponent(cc.Label);
this.title = this.getPathByNode("title").getComponent(cc.Label);
this.addButtonListen(this.btn0, this, this.onClickBtn, 0);
this.addButtonListen(this.btn1, this, this.onClickBtn, 1);
};
e.prototype.updateShow = function(t, e, o) {
this.parent = o;
this.taskId = t;
var i = a.getItem(t, "mysterywish_task");
this.nameLabel.string = c.getText(i.describe);
this.desLabel.string = c.getText(6017192).replace(/\[1\]/, "" + i.reward[0]);
var s;
s = 0 == e[1] ? e[0] + "/" + i.require : 1 == e[1] ? c.getText(593) : c.getText(791);
this.title.string = s;
this.btn0.active = 1 == e[1];
this.btn1.active = 0 == e[1];
};
e.prototype.onClickBtn = function(t) {
0 == t.node.tag1 && this.taskId > 0 && this.parent.onClickReceive(this.taskId);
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