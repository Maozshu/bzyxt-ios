ApplyRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "91b2acBHJRJiqsYh5ZK3p43", "ApplyRender");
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
o.ApplyRender = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/models/CopyTeamModel"), c = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/gameconfigs/CFMgr"), p = t("../../../scripts/models/RoleOtherInfo"), h = cc._decorator.ccclass, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e._data = {};
e.txtAy = [];
e.okBtn = null;
e.cancelBtn = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.txtAy.push(this.getPathByNode("label1").getComponent(cc.Label));
this.txtAy.push(this.getPathByNode("label2").getComponent(cc.Label));
this.txtAy.push(this.getPathByNode("label3").getComponent(cc.Label));
this.okBtn = this.getPathByNode("Y");
this.cancelBtn = this.getPathByNode("N");
this.addButtonListen(this.okBtn, this, this.onTapCallBack, 0);
this.addButtonListen(this.cancelBtn, this, this.onTapCallBack, 1);
};
e.prototype.dataChanged = function(t) {
this._data = t;
this.txtAy[0].string = p.RoleOtherInfo.changeInputWordStr(t.ApplyRoleName);
var e = l.getItem(t.RoleSkillLevel, "level");
this.txtAy[2].string = c.getText(e.abbreviation);
t.hasOwnProperty("SeniorSchool") && t.SeniorSchool > 0 ? this.txtAy[1].string = c.getSchool(t.RoleSchool) + "|" + c.getSchool(t.SeniorSchool) : this.txtAy[1].string = c.getSchool(t.RoleSchool);
};
e.prototype.onTapCallBack = function(t) {
var e = t.node.tag1;
a.CopyTeamModel.reqHandleApply(this._data.ApplyRoleId, e, {});
};
return n([ h ], e);
}(r.UIComponent);
o.ApplyRender = d;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/CopyTeamModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0
} ],