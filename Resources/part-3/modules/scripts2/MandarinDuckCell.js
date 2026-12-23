MandarinDuckCell: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "aacf6/OaLJIjJbiXbE+Ow6I", "MandarinDuckCell");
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
o.MandarinDuckCell = void 0;
var r = t("../../../../scripts/gameconfigs/LangMgr"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/models/RoleOtherInfo"), l = t("../../../../scripts/models/vos/RoleBaseInfo"), p = t("../../../../scripts/models/MarryModel"), h = t("../../../../scripts/gui/uicomponents/Alert"), d = cc._decorator.ccclass, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.lbName = null;
e.lbRelation = null;
e.lbDes = null;
e.spHead = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.lbName = this.getPathByNode("sprite/label");
this.lbRelation = this.getPathByNode("sprite/label2");
this.lbDes = this.getPathByNode("sprite/label1");
this.spHead = this.getPathByNode("sprite/sprite1");
this.addButtonListen(this.node, this, this.onClickSelf);
};
e.prototype.start = function() {
this.setSpriteFrameName(this.spHead, "ui/other/yuanyangpu", "tx_" + this.data.ModelID);
this.lbName.getComponent(cc.Label).string = r.getText(this.data.NpcName);
this.lbDes.getComponent(cc.Label).string = r.getText(this.data.skillLevel);
var t = 0;
c.RoleOtherInfo.matherId == this.data.NpcID && (t = 4898);
p.MarryModel.divorceNpcMap[this.data.NpcID] && (t = 1 == l.RoleBaseInfo.sexState ? 4899 : 4900);
t > 0 && (this.lbRelation.getComponent(cc.Label).string = r.getText(t));
};
e.prototype.onClickSelf = function() {
h.default.showManDarinDuckInfo(this.data);
};
return n([ d ], e);
}(a.UIComponent);
o.MandarinDuckCell = u;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/MarryModel": void 0,
"../../../../scripts/models/RoleOtherInfo": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0
} ],