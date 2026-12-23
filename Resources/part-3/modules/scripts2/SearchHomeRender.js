SearchHomeRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e5aa6/dVXhBnbrtzY6xgKsj", "SearchHomeRender");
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
o.SearchHomeRender = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/models/HomePlantModel"), l = t("../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../scripts/models/RoleOtherInfo"), h = t("../../../scripts/gameconfigs/AppData"), d = cc._decorator.ccclass, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.icon = null;
e.img = null;
e.labels = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
for (var e = 1; e < 5; e++) {
var o = this.getPathByNode("bg/label" + e);
this.labels.push(o);
}
this.icon = this.getPathByNode("bg/icon_steal");
this.icon.active = !1;
this.img = this.getPathByNode("bg/img");
this.img.active = !1;
this.addButtonListen(this.node, this, this.onClick);
};
e.prototype.start = function() {
this.labels[0].getComponent(cc.Label).string = p.RoleOtherInfo.changeInputWordStr(this.data[1]);
this.labels[1].getComponent(cc.Label).string = a.getSchool(this.data[2]);
c.HomePlantModel.homeGeMap.hasOwnProperty(this.data[0]) && (this.labels[1].getComponent(cc.Label).string = a.getSchool(this.data[2]) + "|" + a.getSchool(c.HomePlantModel.homeGeMap[this.data[0]]));
var t = r.getItem(this.data[3], "level"), e = t ? a.getText(t.SkillEvaluate) : "";
this.labels[2].getComponent(cc.Label).string = e;
this.labels[3].getComponent(cc.Label).string = this.data[4];
this.icon.active = this.data[5] > 0;
this.data.length > 7 && parseInt(this.data[7]) > 0 ? this.img.active = !0 : this.img.active = !1;
if ("zh" == h.lang) {
var o = this.labels[0].getComponent(cc.Label).string, i = this.labels[1].getComponent(cc.Label).string;
o.length > 5 ? this.labels[0].getComponent(cc.Label).fontSize = 20 : this.labels[0].getComponent(cc.Label).fontSize = 26;
i.length > 6 ? this.labels[1].getComponent(cc.Label).fontSize = 20 : this.labels[1].getComponent(cc.Label).fontSize = 26;
}
};
e.prototype.onClick = function() {
c.HomePlantModel.openFriendHome(this.data[0], this.data[6], this.data[4]);
};
return n([ d ], e);
}(l.UIComponent);
o.SearchHomeRender = u;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/AppData": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/HomePlantModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0
} ],