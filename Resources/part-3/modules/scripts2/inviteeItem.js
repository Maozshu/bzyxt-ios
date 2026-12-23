inviteeItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "82bf65ATv5MFq3j40z83/CQ", "inviteeItem");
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
o.inviteeItem = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/models/RecruitModel"), c = t("../../../scripts/gameconfigs/CFMgr"), l = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/core/events/MessageCenter"), h = t("../../../scripts/utils/EvName"), d = cc._decorator, u = d.ccclass, g = (d.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.taskName = null;
e.clickBtn = null;
e.tanhao = null;
e.clickBtnLabel = null;
e.gray = null;
e.index = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.taskName = this.getPathByNode("Label");
this.tanhao = this.getPathByNode("backNode/button/Background/tanhao");
this.gray = this.getPathByNode("backNode/button/Background/gray");
this.clickBtnLabel = this.getPathByNode("backNode/button/Background/Label");
this.clickBtn = this.getPathByNode("backNode/button");
this.addButtonListen(this.clickBtn, this, this.onClickBtn);
};
e.prototype.start = function() {
var t = c.getItem(this.data[0], "recruit");
this.taskName.getComponent(cc.Label).string = l.getText(t.describe);
};
e.prototype.addEventListeners = function() {
p.MessageCenter.on(h.EvName.CLEAN_INVITEE_TIPS, this.cleanTips, this);
};
e.prototype.removeEventListeners = function() {
p.MessageCenter.off(h.EvName.CLEAN_INVITEE_TIPS, this.cleanTips, this);
};
e.prototype.setState = function(t) {
if (0 == t[2]) {
this.gray.active = !0;
this.tanhao.active = !1;
this.clickBtn.getComponent(cc.Button).interactable = !1;
this.clickBtnLabel.getComponent(cc.Label).string = l.getText("1435");
} else if (1 == t[2]) {
this.gray.active = !1;
this.tanhao.active = !0;
this.clickBtn.getComponent(cc.Button).interactable = !0;
this.clickBtnLabel.getComponent(cc.Label).string = l.getText("593");
} else if (2 == t[2]) {
this.gray.active = !1;
this.tanhao.active = !1;
this.clickBtn.getComponent(cc.Button).interactable = !1;
this.clickBtnLabel.getComponent(cc.Label).string = l.getText("791");
}
};
e.prototype.onClickBtn = function() {
a.RecruitModel.requestAward(this.index, 1);
this.tanhao.active = !1;
this.clickBtn.getComponent(cc.Button).interactable = !1;
this.clickBtnLabel.getComponent(cc.Label).string = l.getText("791");
};
e.prototype.cleanTips = function() {
this.tanhao.active = !1;
};
e.prototype.setData = function(t, e) {
this.data = t;
this.index = e + 1;
};
return n([ u ], e);
}(r.UIComponent));
o.inviteeItem = g;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/RecruitModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],