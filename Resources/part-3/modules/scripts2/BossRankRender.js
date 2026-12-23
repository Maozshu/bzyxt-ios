BossRankRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "743dfZZblRCSZIGKAx91mgD", "BossRankRender");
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
o.BossRankRender = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/models/vos/RoleBaseInfo"), l = t("../../../scripts/models/RoleOtherInfo"), p = t("../../../scripts/gameconfigs/AppData"), h = cc._decorator.ccclass, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.rankTxt = null;
e.nameTxt = null;
e.schoolTxt = null;
e.damageTxt = null;
e.selectImg = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.rankTxt = this.getPathByNode("label1").getComponent(cc.Label);
this.nameTxt = this.getPathByNode("label2").getComponent(cc.Label);
this.schoolTxt = this.getPathByNode("label3").getComponent(cc.Label);
this.damageTxt = this.getPathByNode("label4").getComponent(cc.Label);
this.selectImg = this.getPathByNode("selectSpr");
};
e.prototype.setData = function(t, e) {
this.rankTxt.string = t > 10 ? a.getText("1424") : t;
this.nameTxt.string = l.RoleOtherInfo.changeInputWordStr(e.RoleName);
this.damageTxt.string = e.DamageValue.toString() + "(" + e.DamagePercent + "%)";
this.selectImg.active = c.RoleBaseInfo.roleID == e.RoleID;
e.hasOwnProperty("SeniorSchool") && e.SeniorSchool > 0 ? this.schoolTxt.string = a.getSchool(e.RoleBangPai) + "|" + a.getSchool(e.SeniorSchool) : this.schoolTxt.string = a.getSchool(e.RoleBangPai);
if ("zh" == p.lang) {
e.RoleName.length > 6 ? this.nameTxt.fontSize = 20 : this.nameTxt.fontSize = 26;
e.hasOwnProperty("SeniorSchool") && e.SeniorSchool > 0 ? this.schoolTxt.fontSize = 20 : this.schoolTxt.fontSize = 26;
e.DamageValue > 99999 && (this.damageTxt.fontSize = 24);
}
};
return n([ h ], e);
}(r.UIComponent);
o.BossRankRender = d;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/AppData": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0
} ],