SwornBgUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b9331Mjc4FP853HetMos0sf", "SwornBgUI");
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
o.SwornBgUI = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/mgrs/BundleMgr"), c = t("../../../scripts/utils/EvName"), l = t("../../../scripts/gui/uiComSCript/ComBgUI"), p = cc._decorator, h = p.ccclass, d = (p.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.selectIdx = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.setHideTop();
};
e.prototype.start = function() {
var t = this;
a.default.prefabs.load("sworn/swornUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.addComponent("GuanGongUI");
t.downNode.addChild(i);
});
this.setSelectShowUI(2);
};
e.prototype.onChangeSwornUI = function(t, e) {
this.setSelectShowUI(e);
};
e.prototype.setSelectShowUI = function(t) {
if (t != this.selectIdx) {
this.selectIdx = t;
var e = this, o = "GuanGongUI" + t;
e.midleNode.destroyAllChildren();
a.default.prefabs.load("sworn/" + o, cc.Prefab, function(t, i) {
var s = cc.instantiate(i);
s.addComponent(o);
e.midleNode.addChild(s);
});
}
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(c.EvName.SWORN_CHANGE_OPTION, this.onChangeSwornUI, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(c.EvName.SWORN_CHANGE_OPTION, this.onChangeSwornUI, this);
};
return n([ h ], e);
}(l.ComBgUI));
o.SwornBgUI = d;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gui/uiComSCript/ComBgUI": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/utils/EvName": void 0
} ],