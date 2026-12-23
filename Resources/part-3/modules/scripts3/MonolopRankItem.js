MonolopRankItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "38b32kh6ydFSbCKa2sAcC3Z", "MonolopRankItem");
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
o.MonolopRankItem = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/models/RankModel"), c = cc._decorator, p = c.ccclass, l = (c.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.rank = null;
e.nameLabel = null;
e.score = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.rank = this.getPathByNode("rank").getComponent(cc.Label);
this.nameLabel = this.getPathByNode("name").getComponent(cc.Label);
this.score = this.getPathByNode("score").getComponent(cc.Label);
};
e.prototype.onClick = function() {
a.RankModel.reqRankLook(this.data.roleInfo.roleID, 1);
};
e.prototype.setData = function(t, e) {
this.data = e;
this.rank.string = (t + 1).toString();
this.nameLabel.string = e[0];
this.score.string = e[1];
};
return n([ p ], e);
}(r.UIComponent));
o.MonolopRankItem = l;
cc._RF.pop();
}, {
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/RankModel": void 0
} ],