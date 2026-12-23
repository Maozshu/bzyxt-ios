FollowerItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "0ca3eqLxjdM5rUsSPMQZosh", "FollowerItem");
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
o.FollowerItem = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gui/uicomponents/UIComponent"), p = t("../../mgrs3/DelegateMgr"), l = t("../../model3/DelegateModel"), h = t("../../../scripts/models/ColorVerModel"), u = cc._decorator, d = u.ccclass, g = (u.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.btn = null;
e.state = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.btn = this.getPathByNode("btn");
this.addButtonListen(this.btn, this, this.onSelected);
};
e.prototype.setData = function(t, e) {
this.data = t;
this.state = e;
};
e.prototype.start = function() {
var t, e = a.getItem(this.data.id, "helper"), o = h.ColorVerModel.colorState, i = this.getPathByNode("butlerIcon"), s = cc.assetManager.getBundle("delegateBundle");
t = o ? "uiSpine/blackRes/helper_" + this.data.id : "uiSpine/colorRes/helper_" + this.data.id;
this.setSkeletonData(i, "resource/" + t, "stand", e.size_scene * p.DelegateMgr.uiScaleParam, 0, null, !0, !0, s);
var n = l.DelegateModel.followId == this.data.id, c = 6002407;
2 == this.state ? c = 6002408 : 3 == this.state && (c = 6002409);
this.getPathByNode("state").getComponent(cc.Label).string = r.getText(c);
this.getPathByNode("name").getComponent(cc.Label).string = r.getText(this.data.name);
this.btn.active = 3 != this.state || n;
this.btn.getComponentInChildren(cc.Label).string = r.getText(n ? 6002410 : 6002406);
};
e.prototype.onSelected = function() {
l.DelegateModel.reqCallHelper(this.data.id);
};
return n([ d ], e);
}(c.UIComponent));
o.FollowerItem = g;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/ColorVerModel": void 0,
"../../mgrs3/DelegateMgr": "DelegateMgr",
"../../model3/DelegateModel": "DelegateModel"
} ],