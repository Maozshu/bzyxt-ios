SwapSkIR: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "7cad0vedOFIx5dIuZZSXPdF", "SwapSkIR");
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
o.SwapSkIR = void 0;
var r = t("../../../../scripts/gameconfigs/CFMgr"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = cc._decorator, l = c.ccclass, p = c.property, h = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.skillName = null;
e.lvTxt = null;
e.selectedBtn = null;
e.disabled = !1;
e.on = !1;
e.id = -1;
e.lv = 0;
e.data = null;
return e;
}
e.prototype.setData = function(t) {
this.data = t;
this.id = t.id;
var e = r.getItem(this.data.id, "skill");
this.skillName.string = a.getText(e.Name);
3 != e.Type1 ? this.lvTxt.string = a.getText(471) + this.data.lv : this.lvTxt.string = "";
this.selectedBtn.getChildByName("checkmark").active = this.data.on;
this.setDisabled(this.data.disabled);
};
e.prototype.setTag = function(t, e) {
var o = this.selectedBtn.getComponent(cc.Button).clickEvents;
if (o.length) {
o[0].customEventData = String(t);
o[0].handler = 0 == e ? "onUpperSelected" : "onNetherSelected";
}
};
e.prototype.setDisabled = function(t) {
if (t != this.disabled) {
this.disabled = t;
if (this.disabled) {
this.skillName.node.color = cc.color(150, 150, 150, 255);
this.lvTxt.node.color = cc.color(150, 150, 150, 255);
} else {
this.skillName.node.color = cc.color(0, 0, 0, 255);
this.lvTxt.node.color = cc.color(0, 0, 0, 255);
}
}
};
n([ p(cc.Label) ], e.prototype, "skillName", void 0);
n([ p(cc.Label) ], e.prototype, "lvTxt", void 0);
n([ p(cc.Node) ], e.prototype, "selectedBtn", void 0);
return n([ l ], e);
}(cc.Component);
o.SwapSkIR = h;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0
} ],