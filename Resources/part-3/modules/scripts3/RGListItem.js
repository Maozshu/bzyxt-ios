RGListItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b0bddAzrU5Cj522xvyoxnYN", "RGListItem");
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
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../gamescenes3/maputils3/GoodEvilUtil"), c = cc._decorator.ccclass, p = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nameLabel = null;
e.scoreLabel = null;
e.rankLabel = null;
e.rank = 0;
e.idx = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameLabel = this.getPathByNode("name");
this.scoreLabel = this.getPathByNode("score");
this.rankLabel = this.getPathByNode("rank");
};
e.prototype.setData = function(t, e, o) {
this.data = t;
this.rank = e;
this.idx = o;
this.initView();
};
e.prototype.initView = function() {
if (this.idx < 3) {
var t = this.getPathByNode("picNode");
a.GoodEvilUtil.setRankPlayerFace(t, this.data);
}
this.nameLabel.getComponent(cc.Label).string = this.data.roleName;
this.scoreLabel.getComponent(cc.Label).string = this.data.reputation;
this.rankLabel.getComponent(cc.Label).string = "" + this.rank;
};
return n([ c ], e);
}(r.UIComponent);
o.default = p;
cc._RF.pop();
}, {
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../gamescenes3/maputils3/GoodEvilUtil": "GoodEvilUtil"
} ],