GoodEvilBoardItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "95c8ehqDvdLprKToSQ/Mj+F", "GoodEvilBoardItem");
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
o.GoodEvilBoardItem = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/models/RankModel"), c = t("../../../gamescenes3/maputils3/GoodEvilUtil"), p = cc._decorator, l = p.ccclass, h = p.property, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.rank = null;
e.emptyLabel = null;
e.notEmptyNode = null;
e.picNode = null;
e.nameLabel = null;
e.score = null;
e.successRate = null;
e.index = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.rank = this.getPathByNode("rank").getComponent(cc.Label);
this.emptyLabel = this.getPathByNode("emptyLabel").getComponent(cc.Label);
this.nameLabel = this.getPathByNode("notEmptyNode/name").getComponent(cc.Label);
this.score = this.getPathByNode("notEmptyNode/score").getComponent(cc.Label);
this.successRate = this.getPathByNode("notEmptyNode/successRate").getComponent(cc.Label);
this.addButtonListen(this.notEmptyNode, this, this.onClick);
this.refresh();
};
e.prototype.refresh = function() {
this.rank.string = (this.index + 1).toString();
if (this.data) {
this.notEmptyNode.active = !0;
this.picNode.removeAllChildren();
c.GoodEvilUtil.setRankPlayerFace(this.picNode, this.data.roleInfo);
this.nameLabel.string = this.data.roleInfo.roleName;
this.score.string = this.data.score;
this.successRate.string = this.data.missRate + "%";
} else this.emptyLabel.node.active = !0;
};
e.prototype.onClick = function() {
a.RankModel.reqRankLook(this.data.roleInfo.roleID, 1);
};
e.prototype.setData = function(t, e) {
this.index = t;
this.data = e;
};
n([ h(cc.Node) ], e.prototype, "notEmptyNode", void 0);
n([ h(cc.Node) ], e.prototype, "picNode", void 0);
return n([ l ], e);
}(r.UIComponent);
o.GoodEvilBoardItem = u;
cc._RF.pop();
}, {
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/RankModel": void 0,
"../../../gamescenes3/maputils3/GoodEvilUtil": "GoodEvilUtil"
} ],