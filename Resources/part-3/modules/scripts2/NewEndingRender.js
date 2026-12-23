NewEndingRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "636f4icmldFVreky7kduihP", "NewEndingRender");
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
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/mgrs/BundleMgr"), c = cc._decorator, l = c.ccclass, p = c.property, h = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nameTxt = null;
e.desTxt = null;
e.selectImg = null;
e.dataObj = null;
e.stateValue = 0;
e.sf = null;
return e;
}
e.prototype.start = function() {};
e.prototype.setData = function(t) {
var e = this;
this.node.active = !0;
this.dataObj = t.dataInfo;
this.stateValue = t.state;
if (this.stateValue > 0) {
this.nameTxt.string = r.getText(this.dataObj.title);
this.desTxt.string = r.getText(this.dataObj.des);
} else {
this.nameTxt.string = r.getText(7129);
this.desTxt.string = r.getText(this.dataObj.require_des);
}
var o = "ui/Lunhui/" + this.dataObj.picture;
a.default.common.load(o, cc.SpriteFrame, function(t, i) {
if (i) {
i.addRef();
if (e.selectImg && cc.isValid(e.selectImg)) {
e.selectImg.spriteFrame = i;
e.sf = i;
} else i.decRef();
} else cc.log(o + "不存在，请检查资源");
});
};
e.prototype.onDestroy = function() {
this.sf && this.sf.decRef();
};
n([ p(cc.Label) ], e.prototype, "nameTxt", void 0);
n([ p(cc.Label) ], e.prototype, "desTxt", void 0);
n([ p(cc.Sprite) ], e.prototype, "selectImg", void 0);
return n([ l ], e);
}(cc.Component);
o.default = h;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/mgrs/BundleMgr": void 0
} ],