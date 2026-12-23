StoryEndingSelectRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "80cf0net5hDnoR3Q3TCg5a6", "StoryEndingSelectRender");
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
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/mgrs/BundleMgr"), l = cc._decorator, p = l.ccclass, h = l.property, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.txt = null;
e.img = null;
e.index = -1;
e.itemObj = null;
e.sf = null;
return e;
}
e.prototype.setData = function(t, e) {
var o = this;
this.index = t;
var i = a.getCfItem(e, "Origin");
this.itemObj = i;
this.txt.string = r.getText(this.itemObj.title);
this.node.getComponent(cc.Toggle).isChecked = !1;
this.node.getComponent(cc.Toggle).checkEvents[0].customEventData = String(this.index);
var s = "ui/Lunhui/" + this.itemObj.picture;
c.default.common.load(s, cc.SpriteFrame, function(t, e) {
if (t) cc.log(t); else {
e.addRef();
if (o.img && cc.isValid(o.img, !0)) {
o.img.spriteFrame = e;
o.sf = e;
} else e.decRef();
}
});
};
e.prototype.onDestroy = function() {
this.sf && this.sf.decRef();
};
n([ h(cc.Label) ], e.prototype, "txt", void 0);
n([ h(cc.Sprite) ], e.prototype, "img", void 0);
return n([ p ], e);
}(cc.Component);
o.default = d;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/mgrs/BundleMgr": void 0
} ],