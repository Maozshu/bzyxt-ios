SchoolArenaRankUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "fbc99q35uZCKLMlMrzfu+9T", "SchoolArenaRankUI");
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
o.SchoolArenaRankUI = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/core/events/MessageCenter"), p = t("../../../scripts/models/SchoolModel"), h = t("../../../scripts/net/HttpConst"), d = t("../../../scripts/models/vos/RoleBaseInfo"), u = t("../../../scripts/gui/uicomponents/Alert"), g = t("../../../scripts/models/RoleOtherInfo"), f = cc._decorator.ccclass, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.titleLabel = null;
e.icon = null;
e.content = null;
e.tipsLabel = null;
e.item = null;
e.sv = null;
e.toggles = [];
e.tipsBtn = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.titleLabel = this.getPathByNode("Bg/title/Label");
this.icon = this.getPathByNode("Bg/title/icon");
this.content = this.getPathByNode("Bg/ScrollView/view/content");
this.sv = this.getPathByNode("Bg/ScrollView");
for (var e = 0; e < 2; e++) {
var o = this.getPathByNode("Bg/ToggleGroup/Toggle" + (e + 1));
this.addButtonListen(o, this, this.onClick, e, 1e3);
this.toggles.push(o);
}
this.tipsLabel = this.getPathByNode("Bg/Label");
this.tipsBtn = this.getPathByNode("Bg/Button");
this.addButtonListen(this.tipsBtn, this, this.onTipsClick);
this.item = this.getPathByNode("Item");
this.item.removeFromParent(!1);
this.getPathByNode("Bg").on(cc.Node.EventType.TOUCH_START, function() {
return !1;
}, this, !1);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
e.prototype.addEventListeners = function() {
l.MessageCenter.on(h.HttpConst.STC_SCHOOL_RANK_RES, this.onSchoolRankRes, this);
};
e.prototype.removeEventListeners = function() {
l.MessageCenter.off(h.HttpConst.STC_SCHOOL_RANK_RES, this.onSchoolRankRes, this);
};
e.prototype.start = function() {
this.tipsLabel.active = !0;
this.setSpriteFrame(this.icon, "ui/menpai/sect_" + p.SchoolModel.othenSchool);
this.titleLabel.getComponent(cc.Label).string = a.getSchool(p.SchoolModel.othenSchool);
if (9 != d.RoleBaseInfo.school) {
this.toggles[1].active = !1;
this.toggles[0].getComponent(cc.Toggle).isChecked = !0;
}
p.SchoolModel.reqSchoolRankReq({
schoolId: p.SchoolModel.othenSchool,
queueId: 1
});
};
e.prototype.onClick = function(t) {
if (0 == t.node.tag1) p.SchoolModel.reqSchoolRankReq({
schoolId: p.SchoolModel.othenSchool,
queueId: 1
}); else if (9 == d.RoleBaseInfo.school) p.SchoolModel.reqSchoolRankReq({
schoolId: p.SchoolModel.othenSchool,
queueId: p.SchoolModel.signData.queueId
}); else {
this.tipsLabel.active = !0;
this.content.removeAllChildren();
}
};
e.prototype.onTipsClick = function() {
u.default.show(a.getText(6179));
};
e.prototype.onSchoolRankRes = function(t, e) {
e.rankItems.length > 0 ? this.tipsLabel.active = !1 : this.tipsLabel.active = !0;
this.addItem(e.rankItems);
};
e.prototype.addItem = function(t) {
this.sv.getComponent(cc.ScrollView).scrollToTop();
this.content.removeAllChildren();
for (var e = 0; e < t.length; e++) {
var o = cc.instantiate(this.item);
o.active = !0;
this.content.addChild(o);
for (var i = 0; i < 4; i++) {
var s = o.getChildByName("Label" + (i + 1));
if (0 == i) s.getComponent(cc.Label).string = (e + 1).toString(); else if (2 == i) {
var n = r.getItem(t[e].RoleLevel < 1 ? 1 : t[e].RoleLevel, "level");
s.getComponent(cc.Label).string = a.getText(n.SkillEvaluate);
} else if (3 == i) {
var c = [ a.getText(6162), a.getText(6163), a.getText(6164) ];
s.getComponent(cc.Label).string = c[t[e].Status - 1];
} else s.getComponent(cc.Label).string = g.RoleOtherInfo.changeInputWordStr(t[e].RoleName);
}
}
};
return n([ f ], e);
}(c.UIComponent);
o.SchoolArenaRankUI = m;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/SchoolModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/net/HttpConst": void 0
} ],