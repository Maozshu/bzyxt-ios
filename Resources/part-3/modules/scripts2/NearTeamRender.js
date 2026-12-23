NearTeamRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "26e17c3SOJGFqUztqCszjzz", "NearTeamRender");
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
o.NearTeamRender = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/models/CopyTeamModel"), c = t("../../../scripts/models/RoleOtherInfo"), l = cc._decorator.ccclass, p = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e._data = {};
e.txtAy = [];
e.selectBtn = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.txtAy.push(this.getPathByNode("label1").getComponent(cc.Label));
this.txtAy.push(this.getPathByNode("label2").getComponent(cc.Label));
this.txtAy.push(this.getPathByNode("label3").getComponent(cc.Label));
this.txtAy.push(this.getPathByNode("label4").getComponent(cc.Label));
this.selectBtn = this.getPathByNode("button");
this.addButtonListen(this.selectBtn, this, this.onTapApply);
};
e.prototype.setData = function(t) {
this._data = t;
this.txtAy[0].string = c.RoleOtherInfo.changeInputWordStr(t.TeamLeaderName);
this.txtAy[1].string = t.TeamProgress + "%";
this.txtAy[2].string = t.TeamLength + "/" + t.TeamCapacity;
t.hasOwnProperty("TeamDeclaration") && (this.txtAy[3].string = t.TeamDeclaration);
this.selectBtn.active = parseInt(t.TeamLength) < parseInt(t.TeamCapacity);
};
e.prototype.onTapApply = function() {
a.CopyTeamModel.reqApplyJoin(this._data.TeamId);
};
return n([ l ], e);
}(r.UIComponent);
o.NearTeamRender = p;
cc._RF.pop();
}, {
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/CopyTeamModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0
} ],