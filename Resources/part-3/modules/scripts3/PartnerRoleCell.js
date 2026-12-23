PartnerRoleCell: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8335fbD64RLi49eydKE7tAS", "PartnerRoleCell");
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
o.PartnerRoleCell = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../utils3/EvName3"), l = t("../../../scripts/core/events/MessageCenter"), h = t("../../../scripts/models/PartnerModel"), u = cc._decorator.ccclass, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.roleImg = null;
e.roleName = null;
e.roleTypeImg = null;
e.stateNode = null;
e.flowNode = null;
e.fightNode = null;
e.breakIcon = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.roleImg = this.getPathByNode("icon");
this.roleName = this.getPathByNode("nameLabel").getComponent(cc.Label);
this.roleTypeImg = this.getPathByNode("typePic");
this.stateNode = this.getPathByNode("layontNode");
this.flowNode = this.getPathByNode("layontNode/flowIcon");
this.fightNode = this.getPathByNode("layontNode/fightIcon");
this.breakIcon = this.getPathByNode("breakSpr");
this.addButtonListen(this.node, this, this.onClick);
};
e.prototype.start = function() {
var t = a.getItem(this.data.id, "Friend");
if (1 == t.type) {
var e = a.getItem(t.content, "propose"), o = cc.assetManager.getBundle("colorRes");
this.setSpriteFrame(this.roleImg, "npcs/" + e.married_model.toString(), !0, null, o);
} else this.setSpriteFrame(this.roleImg, "ui/FriendNpc/" + t.content.toString(), !0);
this.setSpriteFrame(this.roleTypeImg, "ui/FriendNpc/type" + t.type.toString());
this.roleName.string = c.getText(t.name);
this.showPartnerState(this.data);
};
e.prototype.showPartnerState = function(t) {
1 == t.s || 1 == t.fs ? this.stateNode.active = !0 : this.stateNode.active = !1;
this.flowNode.active = 1 == t.s;
this.fightNode.active = 1 == t.fs;
this.breakIcon.active = 1 == t.isBreak;
};
e.prototype.setFollowState = function(t) {
var e = h.PartnerModel.partnetDatas[t];
this.showPartnerState(e);
};
e.prototype.refreshBreakState = function(t) {
var e = h.PartnerModel.partnetDatas[t];
this.breakIcon.active = 1 == e.isBreak;
};
e.prototype.setData = function(t) {
this.data = t;
};
e.prototype.onClick = function() {
cc.log("cur id = " + this.data.id);
this.node.getComponent(cc.Toggle).isChecked || l.MessageCenter.dispatch(p.EvName3.PARTNET_CHANGE_PARTNERS, {
id: this.data.id
});
};
return n([ u ], e);
}(r.UIComponent);
o.PartnerRoleCell = d;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/PartnerModel": void 0,
"../../utils3/EvName3": "EvName3"
} ],